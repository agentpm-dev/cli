#![allow(dead_code)]

use super::action::SemanticActionProposal;
use crate::harness_config::HarnessTraceContent;
use crate::harness_engine::{EffectivePhase, PhaseActionLedgerEntry, PhaseResult, estimate_tokens};
use crate::harness_observability::{RunUsage, apply_content_policy_to_value};
use crate::manifest::{
    MemoryRetrievalMode, MemorySpaceModel, ProfileConstraintStrength, ProfileMetadata,
};
use anyhow::{Context, Result};
use serde::{Deserialize, Serialize};
use serde_json::{Value, json};
use std::collections::BTreeSet;
use std::collections::{BTreeMap, VecDeque};
use std::path::PathBuf;

pub const CONSUMER_RUN_CONTEXT_SECTION_TITLE: &str = "CONSUMER / RUN CONTEXT";
pub const EFFECTIVE_CAPABILITY_CATALOG_SECTION_TITLE: &str = "EFFECTIVE CAPABILITY CATALOG";
pub const CURRENT_PHASE_LOCAL_TRANSCRIPT_SECTION_TITLE: &str = "CURRENT PHASE-LOCAL TRANSCRIPT";
pub(crate) const SUCCESSFUL_ACTION_RESULT_CONTROL: &str = "If the phase-local transcript already contains successful ActionResults for all requested executable actions, do not propose any of those actions again; propose phase_completion next. For repeated actions, compare action kind, identity, and arguments.";
pub(crate) const SUCCESSFUL_REVIEW_ACTION_RESULT_CONTROL: &str = "If the review transcript already contains successful ActionResults for all requested Memory actions, do not propose any of those actions again; propose persistence_review_complete next. For repeated actions, compare action kind, identity, and arguments.";
pub(crate) const PERSISTENCE_REVIEW_TARGET_SELECTION_CONTROL: &str = "Choose the Memory action whose fixed package, space, and record-type semantics match the intended durable target exactly. Use persistence_review_complete when no further Memory work is needed.";

const PROVIDER_ACTION_ALIAS_MAX_LEN: usize = 64;
const PROVIDER_ACTION_HASH_LEN: usize = 8;
const MEMORY_FILTER_PATH_ENUMERATION_LIMIT: usize = 128;
const CROSS_PHASE_DETAIL_BUDGET_TOKENS: u64 = 1_200;
const CROSS_PHASE_LEDGER_FLOOR_TOKENS: u64 = 160;
const CROSS_PHASE_OUTPUT_ENTRY_MAX_TOKENS: u64 = 320;

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub enum TranscriptEntryKind {
    UserInput,
    Assistant,
    ActionResult,
    RepairFeedback,
}

#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
pub struct TranscriptEntry {
    pub kind: TranscriptEntryKind,
    pub content: Value,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub action_succeeded: Option<bool>,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
pub struct PackageSnapshot {
    pub kind: String,
    pub name: String,
    pub version: String,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub root: Option<PathBuf>,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
pub struct ConsumerContextSnapshot {
    pub state: String,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub file: Option<String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub path: Option<PathBuf>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub content: Option<String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub byte_size: Option<u64>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub approximate_tokens: Option<u64>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub sha256: Option<String>,
}

#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
pub struct ModelProviderSelection {
    pub provider: String,
    pub model: String,
    pub options: Value,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
pub struct ServiceReadinessSnapshot {
    pub kind: String,
    pub identity: String,
    pub state: String,
}

#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
pub struct ToolRuntimeSnapshot {
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub identity: Option<String>,
    pub name: String,
    pub version: String,
    pub description: String,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub root: Option<PathBuf>,
    pub input_schema: Value,
    pub state: String,
    pub source: String,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
pub struct SkillResourceSnapshot {
    pub id: String,
    pub path: String,
    pub kind: String,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
pub struct SkillRuntimeSnapshot {
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub identity: Option<String>,
    pub name: String,
    pub version: String,
    pub description: String,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub root: Option<PathBuf>,
    pub resources: Vec<SkillResourceSnapshot>,
    pub state: String,
    pub source: String,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
pub struct KnowledgeDocumentSnapshot {
    pub path: String,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub content_type: Option<String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub role: Option<String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub description: Option<String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub bytes: Option<u64>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub sha256: Option<String>,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
pub struct KnowledgeEmbeddingSnapshot {
    pub id: String,
    pub provider: String,
    pub model: String,
    pub dimensions: u64,
    pub metric: String,
    pub normalized: bool,
}

#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
pub struct KnowledgeRetrievalSnapshot {
    #[serde(skip_serializing_if = "Option::is_none")]
    pub strategy: Option<String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub default_top_k: Option<u64>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub default_score_threshold: Option<f64>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub return_citations: Option<bool>,
}

#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
pub struct KnowledgeRuntimeSnapshot {
    pub name: String,
    pub version: String,
    pub mode: String,
    pub description: String,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub root: Option<PathBuf>,
    pub source: String,
    pub state: String,
    pub runtime: String,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub readiness_reason: Option<String>,
    #[serde(default, skip_serializing_if = "Vec::is_empty")]
    pub documents: Vec<KnowledgeDocumentSnapshot>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub embedding: Option<KnowledgeEmbeddingSnapshot>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub retrieval: Option<KnowledgeRetrievalSnapshot>,
}

#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
pub struct MemoryRecordTypeRuntimeSnapshot {
    pub name: String,
    pub schema_version: String,
    pub content_schema: Value,
}

#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
pub struct MemorySpaceRuntimeSnapshot {
    pub package: String,
    pub package_version: String,
    pub space: String,
    pub model: MemorySpaceModel,
    pub description: String,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub root: Option<PathBuf>,
    pub runtime: String,
    pub source: String,
    pub state: String,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub readiness_reason: Option<String>,
    pub binding_scope: String,
    pub scope_keys: Vec<String>,
    pub retrieval_modes: Vec<MemoryRetrievalMode>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub semantic: Option<KnowledgeEmbeddingSnapshot>,
    #[serde(default, skip_serializing_if = "std::ops::Not::not")]
    pub append_only: bool,
    pub record_types: Vec<MemoryRecordTypeRuntimeSnapshot>,
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub(crate) struct MemoryContentFilterPathEnumeration {
    pub paths: Vec<String>,
    pub complete: bool,
}

pub(crate) fn memory_content_filter_paths(schema: &Value) -> Vec<String> {
    memory_content_filter_path_enumeration(schema).paths
}

pub(crate) fn memory_content_filter_path_enumeration(
    schema: &Value,
) -> MemoryContentFilterPathEnumeration {
    let mut paths = BTreeSet::new();
    let mut prefix = Vec::new();
    let mut active_refs = BTreeSet::new();
    let mut complete = true;
    collect_memory_content_filter_paths(
        schema,
        schema,
        &mut prefix,
        &mut paths,
        &mut active_refs,
        &mut complete,
        0,
    );
    MemoryContentFilterPathEnumeration {
        paths: paths.into_iter().collect(),
        complete,
    }
}

fn collect_memory_content_filter_paths(
    schema: &Value,
    root_schema: &Value,
    prefix: &mut Vec<String>,
    paths: &mut BTreeSet<String>,
    active_refs: &mut BTreeSet<String>,
    complete: &mut bool,
    depth: usize,
) {
    if paths.len() >= MEMORY_FILTER_PATH_ENUMERATION_LIMIT {
        *complete = false;
        return;
    }
    if depth > 64 {
        *complete = false;
        return;
    }
    if let Some((reference, resolved_schema)) =
        resolve_schema_ref_for_memory_filter_path(schema, root_schema)
    {
        if !active_refs.insert(reference.to_string()) {
            *complete = false;
            return;
        }
        collect_memory_content_filter_paths(
            resolved_schema,
            root_schema,
            prefix,
            paths,
            active_refs,
            complete,
            depth + 1,
        );
        active_refs.remove(reference);
        return;
    }
    let resolved_schema = schema;
    let Some(object) = resolved_schema.as_object() else {
        return;
    };

    for keyword in ["allOf", "anyOf", "oneOf"] {
        if let Some(schemas) = object.get(keyword).and_then(Value::as_array) {
            for schema in schemas {
                collect_memory_content_filter_paths(
                    schema,
                    root_schema,
                    prefix,
                    paths,
                    active_refs,
                    complete,
                    depth + 1,
                );
            }
        }
    }

    if let Some(items) = object.get("items") {
        collect_memory_content_filter_paths(
            items,
            root_schema,
            prefix,
            paths,
            active_refs,
            complete,
            depth + 1,
        );
    }

    if let Some(properties) = object.get("properties").and_then(Value::as_object) {
        for (property, child) in properties {
            if paths.len() >= MEMORY_FILTER_PATH_ENUMERATION_LIMIT {
                *complete = false;
                return;
            }
            if property.is_empty() || property.contains('.') {
                continue;
            }
            prefix.push(property.clone());
            paths.insert(prefix.join("."));
            collect_memory_content_filter_paths(
                child,
                root_schema,
                prefix,
                paths,
                active_refs,
                complete,
                depth + 1,
            );
            prefix.pop();
        }
    }
}

fn resolve_schema_ref_for_memory_filter_path<'a>(
    schema: &'a Value,
    root_schema: &'a Value,
) -> Option<(&'a str, &'a Value)> {
    let reference = schema.as_object()?.get("$ref")?.as_str()?;
    let pointer = reference.strip_prefix('#')?;
    root_schema
        .pointer(pointer)
        .map(|schema| (reference, schema))
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
pub struct MemoryOperationRefRuntimeSnapshot {
    pub space: String,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub record_type: Option<String>,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
pub struct MemoryOperationRuntimeSnapshot {
    pub package: String,
    pub package_version: String,
    pub operation: String,
    pub operation_type: String,
    pub description: String,
    pub trigger: Value,
    #[serde(default, skip_serializing_if = "Vec::is_empty")]
    pub inputs: Vec<MemoryOperationRefRuntimeSnapshot>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub output: Option<MemoryOperationRefRuntimeSnapshot>,
    #[serde(default, skip_serializing_if = "Vec::is_empty")]
    pub targets: Vec<MemoryOperationRefRuntimeSnapshot>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub source_handling: Option<String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub output_mode: Option<String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub preserve_provenance: Option<bool>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub cascade_derived_records: Option<bool>,
    #[serde(default, skip_serializing_if = "Vec::is_empty")]
    pub referenced_spaces: Vec<String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub root: Option<PathBuf>,
    pub runtime: String,
    pub source: String,
    pub state: String,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub readiness_reason: Option<String>,
    pub binding_scope: String,
    pub scope_keys: Vec<String>,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
pub struct RuntimeCapabilitySnapshot {
    pub kind: String,
    pub identity: String,
    pub scope: String,
    pub source: String,
    pub state: String,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
pub struct McpExportRuntimeSnapshot {
    pub id: String,
    pub host: String,
    pub port: u16,
    pub endpoint: String,
    pub tools: Vec<String>,
    pub state: String,
}

#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
pub struct McpImportRuntimeSnapshot {
    pub server_id: String,
    pub tool_name: String,
    pub identity: String,
    pub description: String,
    pub input_schema: Value,
    pub transport: String,
    #[serde(default, skip_serializing_if = "Vec::is_empty")]
    pub scopes: Vec<String>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub endpoint: Option<String>,
    pub state: String,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub readiness_reason: Option<String>,
    pub source: String,
}

#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
pub struct ProfileSnapshot {
    pub name: String,
    pub version: String,
    pub profile: ProfileMetadata,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize, Default)]
pub struct ProfileBindingSnapshot {
    pub global: Vec<String>,
    pub phases: BTreeMap<String, Vec<String>>,
}

#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
pub struct RuntimeSnapshot {
    pub session_id: String,
    pub workspace_root: PathBuf,
    pub state_dir: PathBuf,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub agent: Option<PackageSnapshot>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub loop_package: Option<PackageSnapshot>,
    pub package_graph: Vec<PackageSnapshot>,
    pub runtime_config_sources: BTreeMap<String, String>,
    pub runtime_scopes: BTreeMap<String, String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub consumer_context: Option<ConsumerContextSnapshot>,
    pub services: Vec<ServiceReadinessSnapshot>,
    pub hook_registrations: Vec<String>,
    pub profiles: Vec<ProfileSnapshot>,
    pub profile_bindings: ProfileBindingSnapshot,
    pub tools: Vec<ToolRuntimeSnapshot>,
    pub skills: Vec<SkillRuntimeSnapshot>,
    pub knowledge: Vec<KnowledgeRuntimeSnapshot>,
    #[serde(default, skip_serializing_if = "Vec::is_empty")]
    pub memory: Vec<MemorySpaceRuntimeSnapshot>,
    #[serde(default, skip_serializing_if = "Vec::is_empty")]
    pub memory_operations: Vec<MemoryOperationRuntimeSnapshot>,
    #[serde(default, skip_serializing_if = "Vec::is_empty")]
    pub mcp_exports: Vec<McpExportRuntimeSnapshot>,
    #[serde(default, skip_serializing_if = "Vec::is_empty")]
    pub mcp_imports: Vec<McpImportRuntimeSnapshot>,
    pub capability_candidates: Vec<RuntimeCapabilitySnapshot>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub model: Option<ModelProviderSelection>,
}

impl RuntimeSnapshot {
    pub fn empty(session_id: String) -> Self {
        Self {
            session_id,
            workspace_root: PathBuf::new(),
            state_dir: PathBuf::new(),
            agent: None,
            loop_package: None,
            package_graph: Vec::new(),
            runtime_config_sources: BTreeMap::new(),
            runtime_scopes: BTreeMap::new(),
            consumer_context: None,
            services: Vec::new(),
            hook_registrations: Vec::new(),
            profiles: Vec::new(),
            profile_bindings: ProfileBindingSnapshot::default(),
            tools: Vec::new(),
            skills: Vec::new(),
            knowledge: Vec::new(),
            memory: Vec::new(),
            memory_operations: Vec::new(),
            mcp_exports: Vec::new(),
            mcp_imports: Vec::new(),
            capability_candidates: Vec::new(),
            model: None,
        }
    }
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
pub struct CapabilityDescriptor {
    pub action_kind: String,
    pub identity: String,
    pub description: String,
    pub source: String,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
pub struct ActionAlias {
    pub alias: String,
    pub action_kind: String,
    pub identity: String,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub provider_shape: Option<String>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub mcp_server: Option<String>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub mcp_tool: Option<String>,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
pub struct AuthoredOutcomeContract {
    pub id: String,
    pub description: String,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
pub struct CompletionContract {
    pub phase_id: String,
    pub explicit_outcomes: Vec<String>,
    #[serde(default, skip_serializing_if = "Vec::is_empty")]
    pub authored_outcomes: Vec<AuthoredOutcomeContract>,
    pub implicit_complete: bool,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
pub struct PromptSection {
    pub number: u8,
    pub title: String,
    pub content: String,
}

#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
pub struct LogicalPrompt {
    pub sections: Vec<PromptSection>,
    pub action_aliases: Vec<ActionAlias>,
    pub completion: CompletionContract,
    pub diagnostics: Vec<String>,
}

impl LogicalPrompt {
    pub fn render_text(&self) -> String {
        self.render_text_with_options(LogicalPromptRenderOptions::default())
    }

    pub fn render_provider_text(&self, include_capability_catalog: bool) -> String {
        self.render_text_with_options(LogicalPromptRenderOptions {
            include_capability_catalog,
            ..LogicalPromptRenderOptions::default()
        })
    }

    pub fn render_provider_text_with_native_turns(
        &self,
        include_capability_catalog: bool,
    ) -> String {
        self.render_text_with_options(LogicalPromptRenderOptions {
            include_capability_catalog,
            include_run_input: false,
            include_transcript: false,
            include_repair_feedback_control: false,
        })
    }

    pub fn has_capability_catalog_section(&self) -> bool {
        self.sections
            .iter()
            .any(|section| section.title == EFFECTIVE_CAPABILITY_CATALOG_SECTION_TITLE)
    }

    fn render_text_with_options(&self, options: LogicalPromptRenderOptions) -> String {
        let mut rendered = String::new();
        for section in &self.sections {
            if !options.include_capability_catalog
                && section.title == EFFECTIVE_CAPABILITY_CATALOG_SECTION_TITLE
            {
                continue;
            }
            if !options.include_transcript
                && section.title == CURRENT_PHASE_LOCAL_TRANSCRIPT_SECTION_TITLE
            {
                continue;
            }
            if !rendered.is_empty() {
                rendered.push_str("\n\n");
            }
            rendered.push_str(&format!("{}. {}\n", section.number, section.title));
            rendered.push_str(&render_prompt_section_content(section, options));
        }
        rendered
    }
}

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
struct LogicalPromptRenderOptions {
    include_capability_catalog: bool,
    include_run_input: bool,
    include_transcript: bool,
    include_repair_feedback_control: bool,
}

impl Default for LogicalPromptRenderOptions {
    fn default() -> Self {
        Self {
            include_capability_catalog: true,
            include_run_input: true,
            include_transcript: true,
            include_repair_feedback_control: true,
        }
    }
}

fn render_prompt_section_content(
    section: &PromptSection,
    options: LogicalPromptRenderOptions,
) -> String {
    let mut content = section.content.clone();
    if section.title == CONSUMER_RUN_CONTEXT_SECTION_TITLE && !options.include_run_input {
        content = omit_run_input_from_context_section(&content);
    }
    if section.title == "HARNESS CONTROL" && !options.include_repair_feedback_control {
        content = omit_repair_feedback_control(&content);
    }
    if section.title == CURRENT_PHASE_LOCAL_TRANSCRIPT_SECTION_TITLE {
        content = render_current_phase_transcript_section(&content);
    }
    content
}

fn render_implicit_completion_contract() -> String {
    "This phase has implicit outcome `complete`; final assistant text with no action may complete the phase. If you propose actions, Harness returns authoritative results before completion.".to_string()
}

fn render_explicit_completion_contract(outcomes: &[AuthoredOutcomeContract]) -> String {
    let mut lines = vec![
        "This phase must complete with exactly one authored outcome. Choose the outcome whose authored description matches this phase result:"
            .to_string(),
    ];
    for outcome in outcomes {
        lines.push(format!("- `{}`: {}", outcome.id, outcome.description));
    }
    lines.join("\n")
}

fn render_current_phase_transcript_section(content: &str) -> String {
    let preamble = "This phase-local transcript is authoritative for actions and results already executed in the current phase. Harness returns authoritative results for executed actions.";
    if content.trim().is_empty() {
        preamble.to_string()
    } else {
        format!("{preamble}\n{content}")
    }
}

fn omit_run_input_from_context_section(content: &str) -> String {
    let remaining = content
        .strip_prefix("Run input:\n")
        .and_then(|rest| rest.split_once("\n\nConsumer Context snapshot:"))
        .map(|(_, context)| format!("Consumer Context snapshot:{context}"))
        .unwrap_or_default();
    if remaining.trim().is_empty() {
        "Run input is carried as the leading provider-native user turn.".into()
    } else {
        remaining
    }
}

fn omit_repair_feedback_control(content: &str) -> String {
    content
        .lines()
        .filter(|line| !line.starts_with("Repair feedback from previous turn: "))
        .collect::<Vec<_>>()
        .join("\n")
}

pub struct PromptAssemblyInput<'a> {
    pub purpose: PromptAssemblyPurpose<'a>,
    pub phase_id: &'a str,
    pub phase_objective: &'a str,
    pub explicit_outcomes: &'a [AuthoredOutcomeContract],
    pub run_input: &'a str,
    pub consumer_context: Option<&'a ConsumerContextSnapshot>,
    pub prior_phase_results: &'a [PhaseResult],
    pub effective_phase: &'a EffectivePhase,
    pub transcript: &'a [TranscriptEntry],
    pub repair_feedback: Option<&'a str>,
}

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum PromptAssemblyPurpose<'a> {
    Phase,
    MemoryWriteReview {
        point: &'a str,
        pending_outcome: &'a str,
    },
}

pub fn assemble_logical_prompt(input: PromptAssemblyInput<'_>) -> LogicalPrompt {
    let implicit_complete = input.explicit_outcomes.is_empty();
    let explicit_outcome_ids = input
        .explicit_outcomes
        .iter()
        .map(|outcome| outcome.id.clone())
        .collect::<Vec<_>>();
    let completion = CompletionContract {
        phase_id: input.phase_id.to_string(),
        explicit_outcomes: explicit_outcome_ids,
        authored_outcomes: input.explicit_outcomes.to_vec(),
        implicit_complete,
    };
    let mut diagnostics = Vec::new();
    let action_aliases = provider_action_aliases(input.effective_phase);

    let outcome_contract = match input.purpose {
        PromptAssemblyPurpose::Phase if implicit_complete => render_implicit_completion_contract(),
        PromptAssemblyPurpose::Phase => {
            render_explicit_completion_contract(input.explicit_outcomes)
        }
        PromptAssemblyPurpose::MemoryWriteReview {
            point,
            pending_outcome,
        } => format!(
            "This is a bounded Memory write review at `{point}` for pending phase outcome `{pending_outcome}`. Use only authorized Memory actions if useful, then propose persistence_review_complete. {PERSISTENCE_REVIEW_TARGET_SELECTION_CONTROL} Do not propose phase_completion."
        ),
    };
    let mut control = format!(
        "Harness authority: propose semantic actions only; Harness validates and executes them.\nExecution model: This is one phase of one Run. Harness owns transitions, executes proposed semantic actions, and returns authoritative results for executed actions. The Run input is the operator goal; the phase objective is this phase's current responsibility. Advance the Run by satisfying this phase rather than doing work assigned to later phases.\nPhase boundary: this phase's working transcript is local. Later phases receive only the selected outcome, phase output, and compact cross-phase action ledger.\nCurrent phase: {}\n{}",
        input.phase_id, outcome_contract
    );
    if let Some(feedback) = input.repair_feedback {
        control.push_str(&format!("\nRepair feedback from previous turn: {feedback}"));
    }
    if transcript_has_successful_action_result(input.transcript) {
        control.push('\n');
        match input.purpose {
            PromptAssemblyPurpose::Phase => control.push_str(SUCCESSFUL_ACTION_RESULT_CONTROL),
            PromptAssemblyPurpose::MemoryWriteReview { .. } => {
                control.push_str(SUCCESSFUL_REVIEW_ACTION_RESULT_CONTROL)
            }
        }
    }

    let mut authored = format!("Phase objective:\n  {}", input.phase_objective);
    let profiles = render_active_profiles(input.effective_phase);
    if !profiles.is_empty() {
        authored.push_str("\n\n");
        authored.push_str(&profiles);
    }
    let loaded_skill_resources = render_loaded_skill_resources(input.transcript);
    if !loaded_skill_resources.is_empty() {
        authored.push_str("\n\n");
        authored.push_str(&loaded_skill_resources);
    }

    let mut context = format!("Run input:\n{}", input.run_input);
    if let Some(consumer_context) = input.consumer_context {
        context.push_str("\n\nConsumer Context snapshot:");
        context.push_str(&format!("\n  state: {}", consumer_context.state));
        if let Some(file) = &consumer_context.file {
            context.push_str(&format!("\n  file: {file}"));
        }
        if let Some(content) = &consumer_context.content {
            context.push_str("\n\n");
            context.push_str(content);
        } else if consumer_context.file.is_some() {
            diagnostics.push("consumer context content is not loaded for this Run".into());
        }
    }

    let cross_phase = render_cross_phase_state(input.prior_phase_results, &mut diagnostics);

    let capability_catalog = if input.effective_phase.capability_catalog.is_empty() {
        "No executable capability descriptors are available for this phase.".to_string()
    } else {
        render_capability_catalog_lines(input.effective_phase, &action_aliases)
    };

    let transcript = if input.transcript.is_empty() {
        "No current phase-local transcript entries.".to_string()
    } else {
        input
            .transcript
            .iter()
            .map(render_transcript_entry)
            .collect::<Vec<_>>()
            .join("\n")
    };

    LogicalPrompt {
        sections: vec![
            PromptSection {
                number: 1,
                title: "HARNESS CONTROL".into(),
                content: control,
            },
            PromptSection {
                number: 2,
                title: "AUTHORED PHASE + BEHAVIOR".into(),
                content: authored,
            },
            PromptSection {
                number: 3,
                title: CONSUMER_RUN_CONTEXT_SECTION_TITLE.into(),
                content: context,
            },
            PromptSection {
                number: 4,
                title: "CROSS-PHASE STATE".into(),
                content: cross_phase,
            },
            PromptSection {
                number: 5,
                title: EFFECTIVE_CAPABILITY_CATALOG_SECTION_TITLE.into(),
                content: capability_catalog,
            },
            PromptSection {
                number: 6,
                title: CURRENT_PHASE_LOCAL_TRANSCRIPT_SECTION_TITLE.into(),
                content: transcript,
            },
        ],
        action_aliases,
        completion,
        diagnostics,
    }
}

#[derive(Debug, Clone, Default)]
struct CrossPhaseDetailPlan {
    render_output: bool,
    output_stub_reason: Option<&'static str>,
    ledger_entries: usize,
    ledger_stub_reason: Option<&'static str>,
}

fn render_cross_phase_state(
    prior_phase_results: &[PhaseResult],
    diagnostics: &mut Vec<String>,
) -> String {
    if prior_phase_results.is_empty() {
        return "No prior PhaseResults.".to_string();
    }

    let mut plans = vec![CrossPhaseDetailPlan::default(); prior_phase_results.len()];
    let mut remaining_budget = CROSS_PHASE_DETAIL_BUDGET_TOKENS;
    let mut budget_omitted_outputs = 0usize;
    let mut capped_outputs = 0usize;
    let mut detailed_outputs = 0usize;
    let mut rendered_ledger_entries = 0usize;
    let mut budget_omitted_ledger_entries = 0usize;
    let mut floor_omitted_ledger_entries = 0usize;
    let mut ledger_floor_reserved_tokens = 0u64;

    for (index, result) in prior_phase_results.iter().enumerate().rev() {
        let has_detail = result.output.is_some() || !result.action_ledger.is_empty();
        if !has_detail {
            continue;
        }

        let mut reserved_ledger_floor = false;
        if !result.action_ledger.is_empty() {
            if CROSS_PHASE_LEDGER_FLOOR_TOKENS <= remaining_budget {
                let entries_to_render = ledger_entries_within_floor(
                    &result.action_ledger,
                    CROSS_PHASE_LEDGER_FLOOR_TOKENS,
                );
                let entries_to_render = entries_to_render.max(1).min(result.action_ledger.len());
                plans[index].ledger_entries = entries_to_render;
                rendered_ledger_entries += entries_to_render;
                if entries_to_render < result.action_ledger.len() {
                    floor_omitted_ledger_entries += result.action_ledger.len() - entries_to_render;
                    plans[index].ledger_stub_reason =
                        Some("omitted: exceeds per-phase ledger floor");
                }
                remaining_budget = remaining_budget.saturating_sub(CROSS_PHASE_LEDGER_FLOOR_TOKENS);
                reserved_ledger_floor = true;
            } else {
                budget_omitted_ledger_entries += result.action_ledger.len();
                plans[index].ledger_stub_reason =
                    Some("omitted: cross-phase detail budget reserved for more recent phases");
            }
        }

        let Some(output) = &result.output else {
            if reserved_ledger_floor {
                ledger_floor_reserved_tokens =
                    ledger_floor_reserved_tokens.saturating_add(CROSS_PHASE_LEDGER_FLOOR_TOKENS);
            }
            continue;
        };
        if !result.action_ledger.is_empty() && !reserved_ledger_floor {
            plans[index].output_stub_reason =
                Some("omitted: cross-phase detail budget reserved for more recent phases");
            budget_omitted_outputs += 1;
            continue;
        }
        let rendered_output = render_prompt_value(output);
        let output_tokens = estimate_tokens(&rendered_output);
        if output_tokens > CROSS_PHASE_OUTPUT_ENTRY_MAX_TOKENS {
            plans[index].output_stub_reason = Some("omitted: exceeds per-phase output cap");
            capped_outputs += 1;
            if reserved_ledger_floor {
                ledger_floor_reserved_tokens =
                    ledger_floor_reserved_tokens.saturating_add(CROSS_PHASE_LEDGER_FLOOR_TOKENS);
            }
            continue;
        }
        if output_tokens <= remaining_budget {
            plans[index].render_output = true;
            remaining_budget = remaining_budget.saturating_sub(output_tokens);
            if reserved_ledger_floor {
                ledger_floor_reserved_tokens =
                    ledger_floor_reserved_tokens.saturating_add(CROSS_PHASE_LEDGER_FLOOR_TOKENS);
            } else if !result.action_ledger.is_empty() {
                budget_omitted_ledger_entries += result.action_ledger.len();
            }
            detailed_outputs += 1;
        } else {
            plans[index].output_stub_reason =
                Some("omitted: cross-phase detail budget reserved for more recent phases");
            budget_omitted_outputs += 1;
            if reserved_ledger_floor {
                ledger_floor_reserved_tokens =
                    ledger_floor_reserved_tokens.saturating_add(CROSS_PHASE_LEDGER_FLOOR_TOKENS);
            }
        }
    }

    let mut lines = Vec::new();
    lines.push(format!(
        "[cross-phase detail budget: {} tokens; ledger floor: {} tokens per detailed phase; output entry cap: {} tokens]",
        CROSS_PHASE_DETAIL_BUDGET_TOKENS,
        CROSS_PHASE_LEDGER_FLOOR_TOKENS,
        CROSS_PHASE_OUTPUT_ENTRY_MAX_TOKENS
    ));
    lines.push(
        "[cross-phase state: compact handoff from earlier phases, not their transcripts. Prior outputs carry conclusions forward; ledger entries show execution history without result payloads or loaded resources.]"
            .into(),
    );
    if prior_phase_results
        .iter()
        .any(|result| !result.action_ledger.is_empty())
    {
        lines.push(
            "[cross-phase action ledger: history only; result payloads and loaded resources are not carried here. Repeat a prior action when the current phase needs its result, refreshed state, or an independently loaded resource.]"
                .into(),
        );
    }
    for (result, plan) in prior_phase_results.iter().zip(plans.iter()) {
        lines.push(format!(
            "- step {} phase `{}` outcome `{}`",
            result.loop_step_number, result.phase_id, result.outcome
        ));
        match &result.output {
            Some(output) if plan.render_output => {
                lines.push(format!("  output: {}", render_prompt_value(output)));
            }
            Some(_output) => {
                let reason = plan
                    .output_stub_reason
                    .unwrap_or("omitted: cross-phase detail budget unavailable");
                lines.push(format!("  output: [{reason}]"));
            }
            None => {
                lines.push("  output: null".into());
            }
        }
        if !result.action_ledger.is_empty() {
            if plan.ledger_entries > 0 {
                lines.push("  action ledger:".into());
                for entry in result.action_ledger.iter().take(plan.ledger_entries) {
                    lines.push(format!(
                        "    - {} {} args: {} status: {}",
                        entry.action_kind, entry.identity, entry.argument_digest, entry.status
                    ));
                }
                if let Some(reason) = plan.ledger_stub_reason {
                    lines.push(format!(
                        "    - [{}; {} prior action entries omitted]",
                        reason,
                        result
                            .action_ledger
                            .len()
                            .saturating_sub(plan.ledger_entries)
                    ));
                }
            } else {
                let reason = plan
                    .ledger_stub_reason
                    .unwrap_or("omitted: cross-phase detail budget unavailable");
                lines.push(format!(
                    "  action ledger: [{reason}; {} prior action entries omitted]",
                    result.action_ledger.len()
                ));
            }
        }
    }
    if budget_omitted_outputs > 0 || capped_outputs > 0 {
        lines.push(format!(
            "[cross-phase output detail marker: {budget_omitted_outputs} output entries omitted by budget; {capped_outputs} output entries stubbed by per-entry cap]"
        ));
    }
    if budget_omitted_ledger_entries > 0 || floor_omitted_ledger_entries > 0 {
        lines.push(format!(
            "[cross-phase action ledger marker: {budget_omitted_ledger_entries} entries omitted by budget; {floor_omitted_ledger_entries} entries omitted by per-phase ledger floor]"
        ));
    }
    if detailed_outputs > 0 || rendered_ledger_entries > 0 {
        diagnostics.push(format!(
            "cross-phase budget: {detailed_outputs} output entries rendered; {budget_omitted_outputs} output entries omitted by budget; {capped_outputs} output entries stubbed by cap; {rendered_ledger_entries} ledger entries rendered; {budget_omitted_ledger_entries} ledger entries omitted by budget; {floor_omitted_ledger_entries} ledger entries omitted by floor; {ledger_floor_reserved_tokens} ledger-floor tokens reserved"
        ));
    } else if budget_omitted_outputs > 0
        || capped_outputs > 0
        || budget_omitted_ledger_entries > 0
        || floor_omitted_ledger_entries > 0
    {
        diagnostics.push(format!(
            "cross-phase budget: no output entries rendered; {budget_omitted_outputs} output entries omitted by budget; {capped_outputs} output entries stubbed by cap; no ledger entries rendered; {budget_omitted_ledger_entries} ledger entries omitted by budget; {floor_omitted_ledger_entries} ledger entries omitted by floor; ledger floor {} tokens per detailed phase",
            CROSS_PHASE_LEDGER_FLOOR_TOKENS
        ));
    }
    lines.join("\n")
}

fn ledger_entries_within_floor(entries: &[PhaseActionLedgerEntry], token_floor: u64) -> usize {
    let mut tokens = 0u64;
    let mut count = 0usize;
    for entry in entries {
        let rendered = format!(
            "{} {} args: {} status: {}",
            entry.action_kind, entry.identity, entry.argument_digest, entry.status
        );
        let entry_tokens = estimate_tokens(&rendered);
        if count > 0 && tokens.saturating_add(entry_tokens) > token_floor {
            break;
        }
        tokens = tokens.saturating_add(entry_tokens);
        count += 1;
    }
    count
}

fn render_capability_catalog_lines(
    effective_phase: &EffectivePhase,
    action_aliases: &[ActionAlias],
) -> String {
    action_aliases
        .iter()
        .map(|alias| {
            let descriptor = effective_phase
                .capability_catalog
                .iter()
                .find(|descriptor| {
                    descriptor.action_kind == alias.action_kind
                        && descriptor.identity == alias.identity
                });
            let action_kind = descriptor
                .map(|descriptor| descriptor.action_kind.as_str())
                .unwrap_or(alias.action_kind.as_str());
            let identity = descriptor
                .map(|descriptor| descriptor.identity.as_str())
                .unwrap_or(alias.identity.as_str());
            let description = descriptor
                .map(|descriptor| descriptor.description.as_str())
                .unwrap_or("Provider-facing action alias with no matching capability descriptor.");
            let provider_shape = alias
                .provider_shape
                .as_deref()
                .map(|shape| format!(" ({shape})"))
                .unwrap_or_default();
            format!(
                "- {} [{}{}] {} — {}",
                alias.alias, action_kind, provider_shape, identity, description
            )
        })
        .collect::<Vec<_>>()
        .join("\n")
}

#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
#[serde(tag = "kind", rename_all = "snake_case")]
pub enum ModelRequestTurn {
    UserInput {
        content: String,
    },
    AssistantContent {
        content: String,
    },
    SemanticActionCall {
        #[serde(skip_serializing_if = "Option::is_none")]
        provider_call_id: Option<String>,
        #[serde(skip_serializing_if = "Option::is_none")]
        provider_alias: Option<String>,
        action_kind: String,
        identity: String,
        arguments: Value,
    },
    SemanticActionResult {
        #[serde(skip_serializing_if = "Option::is_none")]
        provider_call_id: Option<String>,
        action_kind: String,
        identity: String,
        result: Value,
        #[serde(skip_serializing_if = "Option::is_none")]
        action_succeeded: Option<bool>,
    },
    RepairFeedback {
        content: String,
    },
}

pub fn model_request_turns(transcript: &[TranscriptEntry]) -> Vec<ModelRequestTurn> {
    let mut turns = Vec::new();
    for entry in transcript {
        match entry.kind {
            TranscriptEntryKind::UserInput => {
                if let Some(content) = entry.content.as_str() {
                    turns.push(ModelRequestTurn::UserInput {
                        content: content.to_string(),
                    });
                } else {
                    turns.push(ModelRequestTurn::UserInput {
                        content: prompt_content_string(&entry.content),
                    });
                }
            }
            TranscriptEntryKind::Assistant => {
                if let Some(content) = entry.content.as_str() {
                    turns.push(ModelRequestTurn::AssistantContent {
                        content: content.to_string(),
                    });
                } else {
                    turns.push(ModelRequestTurn::AssistantContent {
                        content: prompt_content_string(&entry.content),
                    });
                }
            }
            TranscriptEntryKind::RepairFeedback => {
                if let Some(content) = entry.content.as_str() {
                    turns.push(ModelRequestTurn::RepairFeedback {
                        content: content.to_string(),
                    });
                } else {
                    turns.push(ModelRequestTurn::RepairFeedback {
                        content: prompt_content_string(&entry.content),
                    });
                }
            }
            TranscriptEntryKind::ActionResult => {
                let action_kind = entry
                    .content
                    .get("action_kind")
                    .and_then(Value::as_str)
                    .unwrap_or("semantic_action")
                    .to_string();
                let identity = entry
                    .content
                    .get("identity")
                    .and_then(Value::as_str)
                    .unwrap_or("unknown")
                    .to_string();
                let result = entry
                    .content
                    .get("result")
                    .cloned()
                    .map(sanitize_prompt_value)
                    .unwrap_or_else(|| sanitize_prompt_value(entry.content.clone()));
                let provider_call_id = entry
                    .content
                    .get("provider_call_id")
                    .and_then(Value::as_str)
                    .map(str::to_string);
                let provider_alias = entry
                    .content
                    .get("provider_alias")
                    .and_then(Value::as_str)
                    .map(str::to_string);
                let native_call_id = match (provider_call_id, provider_alias) {
                    (Some(provider_call_id), Some(provider_alias)) => {
                        turns.push(ModelRequestTurn::SemanticActionCall {
                            provider_call_id: Some(provider_call_id.clone()),
                            provider_alias: Some(provider_alias),
                            action_kind: action_kind.clone(),
                            identity: identity.clone(),
                            arguments: entry
                                .content
                                .get("provider_arguments")
                                .cloned()
                                .map(sanitize_prompt_value)
                                .unwrap_or_else(|| json!({})),
                        });
                        Some(provider_call_id)
                    }
                    _ => None,
                };
                turns.push(ModelRequestTurn::SemanticActionResult {
                    provider_call_id: native_call_id,
                    action_kind,
                    identity,
                    result,
                    action_succeeded: entry.action_succeeded,
                });
            }
        }
    }
    turns
}

fn prompt_content_string(content: &Value) -> String {
    render_prompt_value(content)
}

pub(crate) fn provider_action_aliases(effective_phase: &EffectivePhase) -> Vec<ActionAlias> {
    effective_phase
        .capability_catalog
        .iter()
        .flat_map(|descriptor| {
            if descriptor.action_kind == "memory_read" {
                memory_read_provider_action_aliases(descriptor, effective_phase)
            } else if descriptor.action_kind == "memory_write" {
                memory_write_provider_action_aliases(descriptor, effective_phase)
            } else if descriptor.action_kind == "external_mcp_tool" {
                vec![external_mcp_provider_action_alias(
                    descriptor,
                    effective_phase,
                )]
            } else {
                vec![ActionAlias {
                    alias: provider_action_alias(descriptor, effective_phase, None),
                    action_kind: descriptor.action_kind.clone(),
                    identity: descriptor.identity.clone(),
                    provider_shape: None,
                    mcp_server: None,
                    mcp_tool: None,
                }]
            }
        })
        .collect()
}

fn single_provider_action_alias(
    descriptor: &CapabilityDescriptor,
    effective_phase: &EffectivePhase,
    provider_shape: Option<&str>,
) -> ActionAlias {
    ActionAlias {
        alias: provider_action_alias(descriptor, effective_phase, provider_shape),
        action_kind: descriptor.action_kind.clone(),
        identity: descriptor.identity.clone(),
        provider_shape: provider_shape.map(str::to_string),
        mcp_server: None,
        mcp_tool: None,
    }
}

fn external_mcp_provider_action_alias(
    descriptor: &CapabilityDescriptor,
    effective_phase: &EffectivePhase,
) -> ActionAlias {
    let tool = effective_phase
        .active_mcp_tools
        .iter()
        .find(|tool| tool.identity == descriptor.identity);
    ActionAlias {
        alias: provider_action_alias(descriptor, effective_phase, None),
        action_kind: descriptor.action_kind.clone(),
        identity: descriptor.identity.clone(),
        provider_shape: None,
        mcp_server: tool.map(|tool| tool.server_id.clone()),
        mcp_tool: tool.map(|tool| tool.tool_name.clone()),
    }
}

fn provider_action_alias(
    descriptor: &CapabilityDescriptor,
    effective_phase: &EffectivePhase,
    provider_shape: Option<&str>,
) -> String {
    match descriptor.action_kind.as_str() {
        "phase_completion" => "phase_complete".into(),
        "persistence_review_complete" => "persistence_review_complete".into(),
        "memory_read" | "memory_write" => {
            memory_provider_action_alias(descriptor, effective_phase, provider_shape)
        }
        "agentpm_tool" => identity_provider_action_alias("agentpm_tool", descriptor),
        "external_mcp_tool" => identity_provider_action_alias("mcp_tool", descriptor),
        "skill_resource_read" => identity_provider_action_alias("skill_resource", descriptor),
        "knowledge_request" => identity_provider_action_alias("knowledge_request", descriptor),
        other => identity_provider_action_alias(other, descriptor),
    }
}

fn memory_read_provider_action_aliases(
    descriptor: &CapabilityDescriptor,
    effective_phase: &EffectivePhase,
) -> Vec<ActionAlias> {
    let Some(memory) = effective_phase
        .active_memory
        .iter()
        .find(|memory| memory_identity(&memory.package, &memory.space) == descriptor.identity)
    else {
        return vec![single_provider_action_alias(
            descriptor,
            effective_phase,
            None,
        )];
    };

    memory
        .retrieval_modes
        .iter()
        .filter_map(|mode| match mode {
            MemoryRetrievalMode::Key if matches!(memory.model, MemorySpaceModel::Document) => {
                Some("key_document")
            }
            MemoryRetrievalMode::Key => Some("key_record"),
            MemoryRetrievalMode::Filter if memory_filter_shape_supported(memory) => Some("filter"),
            MemoryRetrievalMode::Filter => None,
            MemoryRetrievalMode::Chronological => Some("chronological"),
            MemoryRetrievalMode::FullText => Some("full_text"),
            MemoryRetrievalMode::Semantic => Some("semantic"),
        })
        .map(|provider_shape| ActionAlias {
            alias: provider_action_alias(descriptor, effective_phase, Some(provider_shape)),
            action_kind: descriptor.action_kind.clone(),
            identity: descriptor.identity.clone(),
            provider_shape: Some(provider_shape.into()),
            mcp_server: None,
            mcp_tool: None,
        })
        .collect()
}

pub(crate) fn memory_filter_shape_supported(memory: &MemorySpaceRuntimeSnapshot) -> bool {
    memory.record_types.iter().any(|record_type| {
        let enumeration = memory_content_filter_path_enumeration(&record_type.content_schema);
        !enumeration.complete || !enumeration.paths.is_empty()
    })
}

fn memory_write_provider_action_aliases(
    descriptor: &CapabilityDescriptor,
    effective_phase: &EffectivePhase,
) -> Vec<ActionAlias> {
    let Some(memory) = effective_phase
        .active_memory
        .iter()
        .find(|memory| memory_identity(&memory.package, &memory.space) == descriptor.identity)
    else {
        return vec![single_provider_action_alias(
            descriptor,
            effective_phase,
            None,
        )];
    };

    if memory.record_types.is_empty() {
        return vec![single_provider_action_alias(
            descriptor,
            effective_phase,
            None,
        )];
    }

    let mut aliases = Vec::new();
    for record_type in &memory.record_types {
        let create_shape = if memory.append_only {
            format!("create_only_{}", record_type.name)
        } else {
            format!("create_or_upsert_{}", record_type.name)
        };
        aliases.push(single_provider_action_alias(
            descriptor,
            effective_phase,
            Some(&create_shape),
        ));
        if !memory.append_only {
            let update_shape = format!("update_{}", record_type.name);
            aliases.push(single_provider_action_alias(
                descriptor,
                effective_phase,
                Some(&update_shape),
            ));
        }
    }
    if !memory.append_only {
        aliases.push(single_provider_action_alias(
            descriptor,
            effective_phase,
            Some("delete_or_archive"),
        ));
    }
    aliases
}

fn memory_provider_action_alias(
    descriptor: &CapabilityDescriptor,
    effective_phase: &EffectivePhase,
    provider_shape: Option<&str>,
) -> String {
    let memory = effective_phase
        .active_memory
        .iter()
        .find(|memory| memory_identity(&memory.package, &memory.space) == descriptor.identity);
    if let Some(memory) = memory {
        let provider_shape_contains_record_type =
            descriptor.action_kind == "memory_write" && provider_shape.is_some();
        provider_memory_alias_with_hash(
            &descriptor.action_kind,
            &memory.space,
            provider_shape,
            memory
                .record_types
                .as_slice()
                .first()
                .filter(|_| memory.record_types.len() == 1)
                .filter(|_| !provider_shape_contains_record_type)
                .map(|record_type| record_type.name.as_str()),
            Some(&package_signal(&memory.package)),
            descriptor,
        )
    } else if let Some((package, space)) = split_memory_identity(&descriptor.identity) {
        provider_memory_alias_with_hash(
            &descriptor.action_kind,
            space,
            provider_shape,
            None,
            Some(&package_signal(package)),
            descriptor,
        )
    } else {
        let parts = vec![
            provider_safe_component(&descriptor.action_kind),
            provider_safe_component(&descriptor.identity),
        ];
        provider_alias_with_hash(parts, descriptor)
    }
}

fn provider_memory_alias_with_hash(
    action_kind: &str,
    space: &str,
    provider_shape: Option<&str>,
    fixed_record_type: Option<&str>,
    package_signal: Option<&str>,
    descriptor: &CapabilityDescriptor,
) -> String {
    let (suffix, base_budget) = provider_alias_suffix_and_budget(descriptor, provider_shape);

    let mut parts = vec![
        provider_safe_component(action_kind),
        provider_safe_component(space),
    ];
    if let Some(provider_shape) = provider_shape {
        parts.push(provider_safe_component(provider_shape));
    }
    if let Some(record_type) = fixed_record_type {
        parts.push(provider_safe_component(record_type));
    }
    if let Some(package_signal) = package_signal {
        parts.push(provider_safe_component(package_signal));
    }

    let mut cleaned = parts
        .into_iter()
        .filter(|part| !part.is_empty())
        .collect::<Vec<_>>();
    if cleaned.is_empty() {
        cleaned.push("memory".into());
    }

    if (provider_shape.is_some() || fixed_record_type.is_some()) && cleaned.len() >= 3 {
        let required_count =
            2 + usize::from(provider_shape.is_some()) + usize::from(fixed_record_type.is_some());
        let required = cleaned[..required_count.min(cleaned.len())].to_vec();
        if required.join("_").len() > base_budget {
            let action = required[0].clone();
            let space = required[1].clone();
            let tail = required[2..].to_vec();
            let tail_len = tail.iter().map(String::len).sum::<usize>();
            let underscores = required.len().saturating_sub(1);
            if let Some(space_budget) = base_budget
                .checked_sub(action.len())
                .and_then(|remaining| remaining.checked_sub(tail_len))
                .and_then(|remaining| remaining.checked_sub(underscores))
            {
                let truncated_space = truncate_provider_alias_component(&space, space_budget);
                if !truncated_space.is_empty() {
                    let mut base_parts = vec![action, truncated_space];
                    base_parts.extend(tail);
                    let base = base_parts.join("_");
                    return format!("{base}_{suffix}");
                }
            }
        }
    }

    let mut truncated = truncate_provider_alias_parts(cleaned, base_budget);
    truncated = truncated.trim_matches('_').to_string();
    if truncated.is_empty() {
        truncated = "memory".into();
    }
    format!("{truncated}_{suffix}")
}

fn identity_provider_action_alias(prefix: &str, descriptor: &CapabilityDescriptor) -> String {
    provider_alias_with_hash(
        vec![
            provider_safe_component(prefix),
            provider_safe_component(&identity_signal(&descriptor.identity)),
        ],
        descriptor,
    )
}

fn provider_alias_with_hash(parts: Vec<String>, descriptor: &CapabilityDescriptor) -> String {
    let (suffix, base_budget) = provider_alias_suffix_and_budget(descriptor, None);
    let mut cleaned = parts
        .into_iter()
        .filter(|part| !part.is_empty())
        .collect::<Vec<_>>();
    if cleaned.is_empty() {
        cleaned.push("agentpm_action".into());
    }
    let mut truncated = truncate_provider_alias_parts(cleaned, base_budget);
    truncated = truncated.trim_matches('_').to_string();
    if truncated.is_empty() {
        truncated = "agentpm_action".into();
    }
    format!("{truncated}_{suffix}")
}

fn provider_alias_suffix_and_budget(
    descriptor: &CapabilityDescriptor,
    provider_shape: Option<&str>,
) -> (String, usize) {
    let suffix_source = match provider_shape {
        Some(provider_shape) => format!(
            "{}:{}:{}",
            descriptor.action_kind, descriptor.identity, provider_shape
        ),
        None => format!("{}:{}", descriptor.action_kind, descriptor.identity),
    };
    let suffix = stable_hash_hex(&suffix_source, PROVIDER_ACTION_HASH_LEN);
    let suffix_len = suffix.len() + 1;
    let base_budget = PROVIDER_ACTION_ALIAS_MAX_LEN.saturating_sub(suffix_len);
    (suffix, base_budget)
}

fn provider_safe_component(raw: &str) -> String {
    let mut out = String::new();
    let mut previous_underscore = false;
    for byte in raw.bytes() {
        let ch = match byte {
            b'a'..=b'z' => byte as char,
            b'A'..=b'Z' => (byte as char).to_ascii_lowercase(),
            b'0'..=b'9' => byte as char,
            _ => '_',
        };
        if ch == '_' {
            if !previous_underscore && !out.is_empty() {
                out.push('_');
            }
            previous_underscore = true;
        } else {
            out.push(ch);
            previous_underscore = false;
        }
    }
    let trimmed = out.trim_matches('_').to_string();
    if trimmed
        .as_bytes()
        .first()
        .is_some_and(|byte| byte.is_ascii_digit())
    {
        format!("a_{trimmed}")
    } else {
        trimmed
    }
}

fn truncate_provider_alias_parts(mut parts: Vec<String>, max_len: usize) -> String {
    if parts.join("_").len() <= max_len {
        return parts.join("_");
    }
    while parts.len() > 1 {
        let fixed_len = parts[..parts.len() - 1].join("_").len() + 1;
        if fixed_len < max_len {
            let tail_budget = max_len - fixed_len;
            let tail = truncate_provider_alias_component(
                parts.last().expect("alias parts are not empty"),
                tail_budget,
            );
            if !tail.is_empty() {
                let mut candidate = parts[..parts.len() - 1].to_vec();
                candidate.push(tail);
                return candidate.join("_");
            }
        }
        parts.pop();
        if parts.join("_").len() <= max_len {
            return parts.join("_");
        }
    }
    truncate_provider_alias_component(
        parts
            .first()
            .map(String::as_str)
            .unwrap_or("agentpm_action"),
        max_len,
    )
}

fn truncate_provider_alias_component(value: &str, max_len: usize) -> String {
    if value.len() <= max_len {
        return value.to_string();
    }
    if max_len == 0 {
        return String::new();
    }
    let prefix = value
        .bytes()
        .take(max_len)
        .map(char::from)
        .collect::<String>()
        .trim_matches('_')
        .to_string();
    if prefix.is_empty() || value.as_bytes().get(max_len) == Some(&b'_') {
        return prefix;
    }
    prefix
        .rsplit_once('_')
        .map(|(head, _)| head.trim_matches('_').to_string())
        .filter(|head| !head.is_empty())
        .unwrap_or(prefix)
}

fn stable_hash_hex(value: &str, len: usize) -> String {
    let mut hash: u64 = 0xcbf29ce484222325;
    for byte in value.as_bytes() {
        hash ^= u64::from(*byte);
        hash = hash.wrapping_mul(0x100000001b3);
    }
    format!("{hash:016x}").chars().take(len).collect()
}

fn identity_signal(identity: &str) -> String {
    identity
        .rsplit('/')
        .find(|part| !part.is_empty())
        .unwrap_or(identity)
        .to_string()
}

fn package_signal(package: &str) -> String {
    package
        .rsplit('/')
        .find(|part| !part.is_empty())
        .unwrap_or(package)
        .to_string()
}

fn split_memory_identity(identity: &str) -> Option<(&str, &str)> {
    identity.rsplit_once('/')
}

fn memory_identity(package: &str, space: &str) -> String {
    format!("{package}/{space}")
}

pub(crate) fn is_provider_safe_action_alias(alias: &str) -> bool {
    !alias.is_empty()
        && alias.len() <= PROVIDER_ACTION_ALIAS_MAX_LEN
        && alias
            .bytes()
            .all(|byte| byte.is_ascii_lowercase() || byte.is_ascii_digit() || byte == b'_')
        && alias
            .as_bytes()
            .first()
            .is_some_and(|byte| byte.is_ascii_lowercase())
}

fn transcript_has_successful_action_result(transcript: &[TranscriptEntry]) -> bool {
    transcript.iter().any(|entry| {
        entry.kind == TranscriptEntryKind::ActionResult && entry.action_succeeded == Some(true)
    })
}

fn render_transcript_entry(entry: &TranscriptEntry) -> String {
    if entry.kind == TranscriptEntryKind::ActionResult
        && let (Some(action_kind), Some(identity), Some(result)) = (
            entry.content.get("action_kind").and_then(Value::as_str),
            entry.content.get("identity").and_then(Value::as_str),
            entry.content.get("result"),
        )
    {
        return format!(
            "- ActionResult [{action_kind} {identity}]: {}",
            render_prompt_value(result)
        );
    }
    format!(
        "- {:?}: {}",
        entry.kind,
        render_prompt_value(&entry.content)
    )
}

fn render_prompt_value(value: &Value) -> String {
    sanitize_prompt_value(value.clone()).to_string()
}

fn sanitize_prompt_value(mut sanitized: Value) -> Value {
    apply_content_policy_to_value(&mut sanitized, &HarnessTraceContent::Full);
    sanitized
}

fn render_loaded_skill_resources(transcript: &[TranscriptEntry]) -> String {
    let mut grouped: Vec<(String, Vec<(String, String)>)> = Vec::new();
    for entry in transcript
        .iter()
        .filter(|entry| entry.kind == TranscriptEntryKind::ActionResult)
    {
        if entry.content.get("action_kind").and_then(Value::as_str) != Some("skill_resource_read") {
            continue;
        }
        let result = entry.content.get("result").unwrap_or(&entry.content);
        if result.get("ok").and_then(Value::as_bool) != Some(true) {
            continue;
        }
        let Some(skill) = result.get("skill").and_then(Value::as_str) else {
            continue;
        };
        let Some(resource) = result.get("resource").and_then(Value::as_str) else {
            continue;
        };
        let Some(content) = result.get("content").and_then(Value::as_str) else {
            continue;
        };
        if let Some((_, resources)) = grouped.iter_mut().find(|(candidate, _)| candidate == skill) {
            resources.push((resource.into(), content.into()));
        } else {
            grouped.push((skill.into(), vec![(resource.into(), content.into())]));
        }
    }

    grouped
        .into_iter()
        .map(|(skill, resources)| {
            let loaded_resources = resources
                .into_iter()
                .map(|(resource, content)| {
                    format!(
                        "  Loaded resource: {resource}\n\n{}",
                        indent_skill_content(&content)
                    )
                })
                .collect::<Vec<_>>()
                .join("\n\n");
            format!("Skill: {skill}\n\n{loaded_resources}")
        })
        .collect::<Vec<_>>()
        .join("\n\n")
}

fn indent_skill_content(content: &str) -> String {
    content
        .lines()
        .map(|line| format!("  {line}"))
        .collect::<Vec<_>>()
        .join("\n")
}

fn render_active_profiles(effective_phase: &EffectivePhase) -> String {
    effective_phase
        .active_profiles
        .iter()
        .map(|profile| {
            let mut block = format!("Profile: {}@{}", profile.name, profile.version);
            block.push_str(&render_profile_metadata(&profile.profile));
            block
        })
        .collect::<Vec<_>>()
        .join("\n\n")
}

fn render_profile_metadata(profile: &ProfileMetadata) -> String {
    let mut lines = Vec::new();
    lines.push(format!("\n  Identity role: {}", profile.identity.role));
    if let Some(description) = &profile.identity.description {
        lines.push(format!("  Identity description: {description}"));
    }
    push_list(&mut lines, "  Expertise", &profile.identity.expertise);
    push_list(&mut lines, "  Objectives", &profile.objectives);
    push_list(&mut lines, "  Principles", &profile.principles);
    if let Some(audience) = &profile.audience {
        if let Some(description) = &audience.description {
            lines.push(format!("  Audience: {description}"));
        }
        if let Some(assumed_knowledge) = &audience.assumed_knowledge {
            lines.push(format!("  Audience assumed knowledge: {assumed_knowledge}"));
        }
        push_list(&mut lines, "  Audience adaptation", &audience.adaptation);
    }
    push_list(&mut lines, "  Tone", &profile.communication.tone);
    lines.push(format!(
        "  Verbosity: {:?}",
        profile.communication.verbosity
    ));
    push_list(
        &mut lines,
        "  Communication guidelines",
        &profile.communication.guidelines,
    );
    push_list(
        &mut lines,
        "  Formatting",
        &profile.communication.formatting,
    );
    if let Some(vocabulary) = &profile.communication.vocabulary {
        push_list(&mut lines, "  Preferred vocabulary", &vocabulary.prefer);
        push_list(&mut lines, "  Avoided vocabulary", &vocabulary.avoid);
    }
    push_list(&mut lines, "  Boundaries", &profile.boundaries);
    if !profile.constraints.is_empty() {
        lines.push("  Constraints:".into());
        for constraint in &profile.constraints {
            let strength = match constraint.strength {
                ProfileConstraintStrength::Required => "required",
                ProfileConstraintStrength::Preferred => "preferred",
            };
            lines.push(format!(
                "  - [{strength}] {}: {}",
                constraint.id, constraint.instruction
            ));
        }
    }
    lines.join("\n")
}

fn push_list(lines: &mut Vec<String>, label: &str, values: &[String]) {
    if values.is_empty() {
        return;
    }
    lines.push(format!("{label}:"));
    for value in values {
        lines.push(format!("  - {value}"));
    }
}

#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
pub struct ModelRequest {
    pub runtime: RuntimeSnapshot,
    pub model: Option<ModelProviderSelection>,
    pub prompt: LogicalPrompt,
    #[serde(default, skip_serializing_if = "Vec::is_empty")]
    pub ordered_turns: Vec<ModelRequestTurn>,
    pub run_id: String,
    pub phase_execution_id: String,
    pub phase_id: String,
    pub phase_objective: String,
    pub run_input: String,
    pub prior_phase_results: Vec<PhaseResult>,
    pub transcript: Vec<TranscriptEntry>,
    pub effective_phase: EffectivePhase,
    pub repair_feedback: Option<String>,
}

#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
pub struct ModelRuntimeRequestSnapshot {
    pub runtime_kind: String,
    pub request_kind: String,
    pub provider: String,
    pub model: String,
    pub action_descriptors: usize,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub structured_actions: Option<usize>,
    pub capability_catalog_in_prompt: bool,
    #[serde(default, skip_serializing_if = "Vec::is_empty")]
    pub action_aliases: Vec<ActionAlias>,
    pub turn_strategy: String,
    #[serde(default, skip_serializing_if = "Vec::is_empty")]
    pub ordered_turns: Vec<ModelRequestTurn>,
    #[serde(default, skip_serializing_if = "Vec::is_empty")]
    pub diagnostics: Vec<String>,
    pub prompt: String,
}

impl ModelRuntimeRequestSnapshot {
    pub fn into_trace_fields(self) -> Result<BTreeMap<String, Value>> {
        let value =
            serde_json::to_value(self).context("serializing model runtime request snapshot")?;
        let Value::Object(map) = value else {
            return Ok(BTreeMap::new());
        };
        Ok(map.into_iter().collect())
    }
}

#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
pub struct ModelTurn {
    pub assistant_content: Option<String>,
    pub actions: Vec<SemanticActionProposal>,
    #[serde(default)]
    pub usage: RunUsage,
    #[serde(default)]
    pub finish_reason: Option<String>,
    #[serde(default)]
    pub provider_metadata: BTreeMap<String, Value>,
}

pub trait ModelRuntime {
    fn capabilities(&self) -> ModelCapabilityAdvertisement {
        ModelCapabilityAdvertisement::default()
    }

    fn inspect_request(&self, _request: &ModelRequest) -> Option<ModelRuntimeRequestSnapshot> {
        None
    }

    fn generate(&mut self, request: ModelRequest) -> Result<ModelTurn, ModelRuntimeFailure>;
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
pub struct ModelCapabilityAdvertisement {
    pub semantic_actions: bool,
    pub structured_output: bool,
    pub multimodal_input: bool,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub context_window_tokens: Option<u64>,
    pub usage_reporting: bool,
}

impl Default for ModelCapabilityAdvertisement {
    fn default() -> Self {
        Self {
            semantic_actions: true,
            structured_output: true,
            multimodal_input: false,
            context_window_tokens: None,
            usage_reporting: true,
        }
    }
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct ModelRuntimeFailure {
    pub message: String,
}

impl ModelRuntimeFailure {
    pub fn new(message: impl Into<String>) -> Self {
        Self {
            message: message.into(),
        }
    }
}

#[derive(Default)]
pub struct ScriptedModelRuntime {
    turns: VecDeque<Result<ModelTurn, ModelRuntimeFailure>>,
    pub requests: Vec<ModelRequest>,
}

impl ScriptedModelRuntime {
    pub fn new(turns: impl IntoIterator<Item = ModelTurn>) -> Self {
        Self {
            turns: turns.into_iter().map(Ok).collect(),
            requests: Vec::new(),
        }
    }

    pub fn with_results(
        turns: impl IntoIterator<Item = Result<ModelTurn, ModelRuntimeFailure>>,
    ) -> Self {
        Self {
            turns: turns.into_iter().collect(),
            requests: Vec::new(),
        }
    }
}

impl ModelRuntime for ScriptedModelRuntime {
    fn inspect_request(&self, request: &ModelRequest) -> Option<ModelRuntimeRequestSnapshot> {
        let selection = request
            .model
            .clone()
            .unwrap_or_else(|| ModelProviderSelection {
                provider: "scripted".into(),
                model: "scripted".into(),
                options: Value::Object(Default::default()),
            });
        let prompt = request.prompt.render_text();
        Some(ModelRuntimeRequestSnapshot {
            runtime_kind: "scripted".into(),
            request_kind: "canonical_model_request".into(),
            provider: selection.provider,
            model: selection.model,
            action_descriptors: request.prompt.action_aliases.len(),
            structured_actions: None,
            capability_catalog_in_prompt: request.prompt.has_capability_catalog_section(),
            action_aliases: request.prompt.action_aliases.clone(),
            turn_strategy: "canonical_request".into(),
            ordered_turns: request.ordered_turns.clone(),
            diagnostics: request.prompt.diagnostics.clone(),
            prompt,
        })
    }

    fn generate(&mut self, request: ModelRequest) -> Result<ModelTurn, ModelRuntimeFailure> {
        self.requests.push(request);
        self.turns
            .pop_front()
            .unwrap_or_else(|| Err(ModelRuntimeFailure::new("scripted model exhausted")))
    }
}

impl ToolRuntimeSnapshot {
    pub fn action_identity(&self) -> &str {
        self.identity.as_deref().unwrap_or(&self.name)
    }
}

impl SkillRuntimeSnapshot {
    pub fn action_identity(&self) -> &str {
        self.identity.as_deref().unwrap_or(&self.name)
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    fn descriptor(action_kind: &str, identity: &str) -> CapabilityDescriptor {
        CapabilityDescriptor {
            action_kind: action_kind.into(),
            identity: identity.into(),
            description: format!("{action_kind} descriptor"),
            source: "test".into(),
        }
    }

    fn outcome(id: &str, description: &str) -> AuthoredOutcomeContract {
        AuthoredOutcomeContract {
            id: id.into(),
            description: description.into(),
        }
    }

    fn memory_space(
        package: &str,
        space: &str,
        record_types: impl IntoIterator<Item = &'static str>,
    ) -> MemorySpaceRuntimeSnapshot {
        MemorySpaceRuntimeSnapshot {
            package: package.into(),
            package_version: "0.1.0".into(),
            space: space.into(),
            model: MemorySpaceModel::Collection,
            description: format!("{space} memory"),
            root: None,
            runtime: "local".into(),
            source: "agent_binding".into(),
            state: "available".into(),
            readiness_reason: None,
            binding_scope: "global".into(),
            scope_keys: vec!["user".into()],
            retrieval_modes: vec![MemoryRetrievalMode::Key],
            semantic: None,
            append_only: false,
            record_types: record_types
                .into_iter()
                .map(|name| MemoryRecordTypeRuntimeSnapshot {
                    name: name.into(),
                    schema_version: "1.0.0".into(),
                    content_schema: Value::Object(Default::default()),
                })
                .collect(),
        }
    }

    fn phase_with(
        capability_catalog: Vec<CapabilityDescriptor>,
        active_memory: Vec<MemorySpaceRuntimeSnapshot>,
    ) -> EffectivePhase {
        EffectivePhase {
            phase_id: "remember".into(),
            tools_allowed: None,
            knowledge_allowed: None,
            memory_read_allowed: None,
            memory_write_allowed: None,
            authored_profile_candidates: Vec::new(),
            active_profiles: Vec::new(),
            active_tools: Vec::new(),
            active_mcp_tools: Vec::new(),
            active_skills: Vec::new(),
            active_knowledge: Vec::new(),
            active_memory,
            active_memory_operations: Vec::new(),
            capability_catalog,
            suppressed_capabilities: Vec::new(),
        }
    }

    fn phase_result(
        step: u64,
        phase_id: &str,
        outcome: &str,
        output: Option<Value>,
    ) -> PhaseResult {
        PhaseResult {
            phase_execution_id: format!("phase-exec-{step}"),
            phase_id: phase_id.into(),
            loop_step_number: step,
            outcome: outcome.into(),
            output,
            action_ledger: Vec::new(),
            usage: RunUsage::default(),
            metadata: BTreeMap::new(),
        }
    }

    fn mcp_tool(server_id: &str, tool_name: &str) -> McpImportRuntimeSnapshot {
        McpImportRuntimeSnapshot {
            server_id: server_id.into(),
            tool_name: tool_name.into(),
            identity: format!("mcp:{server_id}/{tool_name}"),
            description: format!("{server_id} {tool_name} tool"),
            input_schema: json!({ "type": "object" }),
            transport: "stdio".into(),
            scopes: vec!["global".into()],
            endpoint: None,
            state: "available".into(),
            readiness_reason: None,
            source: "harness_config".into(),
        }
    }

    #[test]
    fn memory_filter_path_enumeration_cuts_branching_recursive_refs() {
        let schema = json!({
            "type": "object",
            "$defs": {
                "node": {
                    "type": "object",
                    "properties": {
                        "name": { "type": "string" },
                        "left": { "$ref": "#/$defs/node" },
                        "right": { "$ref": "#/$defs/node" }
                    }
                }
            },
            "properties": {
                "root": { "$ref": "#/$defs/node" }
            }
        });

        let enumeration = memory_content_filter_path_enumeration(&schema);

        assert!(!enumeration.complete);
        assert!(enumeration.paths.len() <= MEMORY_FILTER_PATH_ENUMERATION_LIMIT);
        assert!(enumeration.paths.iter().any(|path| path == "root"));
        assert!(enumeration.paths.iter().any(|path| path == "root.name"));
        assert!(enumeration.paths.iter().any(|path| path == "root.left"));
        assert!(enumeration.paths.iter().any(|path| path == "root.right"));
        assert!(
            !enumeration
                .paths
                .iter()
                .any(|path| path == "root.left.left.left.name")
        );
    }

    #[test]
    fn provider_action_aliases_are_semantic_provider_safe_and_stable() {
        let single_memory = memory_space("@zack/m16-reference-memory", "notes", ["note"]);
        let multi_memory = memory_space(
            "@zack/m16-reference-memory",
            "mixed_notes",
            ["summary", "preference"],
        );
        let capability_catalog = vec![
            descriptor("phase_completion", "remember/completion"),
            descriptor("agentpm_tool", "@zack/search"),
            descriptor("agentpm_tool", "@other/search"),
            descriptor("external_mcp_tool", "incident-data/search"),
            descriptor("skill_resource_read", "@zack/handoff-skill"),
            descriptor("knowledge_request", "@zack/guide"),
            descriptor("memory_read", "@zack/m16-reference-memory/notes"),
            descriptor("memory_write", "@zack/m16-reference-memory/notes"),
            descriptor("memory_write", "@zack/m16-reference-memory/mixed_notes"),
            descriptor("persistence_review_complete", "harness/persistence_review"),
        ];
        let phase = phase_with(
            capability_catalog,
            vec![single_memory.clone(), multi_memory.clone()],
        );

        let aliases = provider_action_aliases(&phase);

        assert_eq!(aliases.len(), 16);
        for alias in &aliases {
            assert!(
                is_provider_safe_action_alias(&alias.alias),
                "alias `{}` should be provider safe",
                alias.alias
            );
            assert!(
                !alias.alias.starts_with("action_"),
                "alias `{}` should not be positional",
                alias.alias
            );
        }
        assert!(aliases.iter().any(|alias| {
            alias.action_kind == "phase_completion" && alias.alias == "phase_complete"
        }));
        assert!(aliases.iter().any(|alias| {
            alias.action_kind == "persistence_review_complete"
                && alias.alias == "persistence_review_complete"
        }));
        let search_aliases = aliases
            .iter()
            .filter(|alias| alias.action_kind == "agentpm_tool")
            .map(|alias| alias.alias.as_str())
            .collect::<Vec<_>>();
        assert_eq!(search_aliases.len(), 2);
        assert_ne!(search_aliases[0], search_aliases[1]);
        assert!(
            search_aliases
                .iter()
                .all(|alias| alias.starts_with("agentpm_tool_search_"))
        );
        let mcp_tool = aliases
            .iter()
            .find(|alias| alias.action_kind == "external_mcp_tool")
            .expect("mcp tool alias");
        assert_eq!(mcp_tool.identity, "incident-data/search");
        assert!(mcp_tool.alias.starts_with("mcp_tool_search_"));
        assert_eq!(
            mcp_tool
                .alias
                .rsplit_once('_')
                .map(|(_, suffix)| suffix.len()),
            Some(PROVIDER_ACTION_HASH_LEN)
        );
        let skill_resource = aliases
            .iter()
            .find(|alias| alias.action_kind == "skill_resource_read")
            .expect("skill resource alias");
        assert_eq!(skill_resource.identity, "@zack/handoff-skill");
        assert!(
            skill_resource
                .alias
                .starts_with("skill_resource_handoff_skill_")
        );
        assert_eq!(
            skill_resource
                .alias
                .rsplit_once('_')
                .map(|(_, suffix)| suffix.len()),
            Some(PROVIDER_ACTION_HASH_LEN)
        );
        let knowledge = aliases
            .iter()
            .find(|alias| alias.action_kind == "knowledge_request")
            .expect("knowledge alias");
        assert_eq!(knowledge.identity, "@zack/guide");
        assert!(knowledge.alias.starts_with("knowledge_request_guide_"));
        assert_eq!(
            knowledge
                .alias
                .rsplit_once('_')
                .map(|(_, suffix)| suffix.len()),
            Some(PROVIDER_ACTION_HASH_LEN)
        );
        let notes_write = aliases
            .iter()
            .find(|alias| {
                alias.action_kind == "memory_write"
                    && alias.identity == "@zack/m16-reference-memory/notes"
                    && alias.provider_shape.as_deref() == Some("create_or_upsert_note")
            })
            .expect("notes write alias");
        assert!(
            notes_write
                .alias
                .starts_with("memory_write_notes_create_or_upsert_note_")
        );
        assert!(aliases.iter().any(|alias| {
            alias.action_kind == "memory_write"
                && alias.identity == "@zack/m16-reference-memory/notes"
                && alias.provider_shape.as_deref() == Some("update_note")
        }));
        assert!(aliases.iter().any(|alias| {
            alias.action_kind == "memory_write"
                && alias.identity == "@zack/m16-reference-memory/notes"
                && alias.provider_shape.as_deref() == Some("delete_or_archive")
        }));
        let notes_read = aliases
            .iter()
            .find(|alias| {
                alias.action_kind == "memory_read"
                    && alias.identity == "@zack/m16-reference-memory/notes"
            })
            .expect("notes read alias");
        assert_eq!(notes_read.provider_shape.as_deref(), Some("key_record"));
        assert!(
            notes_read
                .alias
                .starts_with("memory_read_notes_key_record_note_")
        );
        let mixed_write = aliases
            .iter()
            .find(|alias| {
                alias.action_kind == "memory_write"
                    && alias.identity == "@zack/m16-reference-memory/mixed_notes"
                    && alias.provider_shape.as_deref() == Some("create_or_upsert_summary")
            })
            .expect("mixed write alias");
        assert!(mixed_write.alias.starts_with("memory_write_mixed_notes_"));
        assert!(mixed_write.alias.contains("summary"));
        assert!(aliases.iter().any(|alias| {
            alias.action_kind == "memory_write"
                && alias.identity == "@zack/m16-reference-memory/mixed_notes"
                && alias.provider_shape.as_deref() == Some("create_or_upsert_preference")
        }));
        assert_eq!(
            aliases
                .iter()
                .filter(|alias| {
                    alias.action_kind == "memory_write"
                        && alias.identity == "@zack/m16-reference-memory/mixed_notes"
                        && alias.provider_shape.as_deref() == Some("delete_or_archive")
                })
                .count(),
            1
        );

        let mut expanded_phase = phase_with(
            vec![
                descriptor("agentpm_tool", "@zack/unrelated"),
                descriptor("memory_write", "@zack/m16-reference-memory/notes"),
                descriptor("phase_completion", "remember/completion"),
            ],
            vec![single_memory],
        );
        let stable_alias = provider_action_aliases(&expanded_phase)
            .into_iter()
            .find(|alias| {
                alias.action_kind == "memory_write"
                    && alias.identity == "@zack/m16-reference-memory/notes"
                    && alias.provider_shape.as_deref() == Some("create_or_upsert_note")
            })
            .expect("expanded notes write alias");
        assert_eq!(stable_alias.alias, notes_write.alias);
        expanded_phase.capability_catalog.reverse();
        let reordered_alias = provider_action_aliases(&expanded_phase)
            .into_iter()
            .find(|alias| {
                alias.action_kind == "memory_write"
                    && alias.identity == "@zack/m16-reference-memory/notes"
                    && alias.provider_shape.as_deref() == Some("create_or_upsert_note")
            })
            .expect("reordered notes write alias");
        assert_eq!(reordered_alias.alias, notes_write.alias);
    }

    #[test]
    fn external_mcp_aliases_keep_duplicate_tool_names_distinct_by_server_metadata() {
        let mut phase = phase_with(
            vec![
                descriptor("external_mcp_tool", "mcp:github/search"),
                descriptor("external_mcp_tool", "mcp:linear/search"),
            ],
            Vec::new(),
        );
        phase.active_mcp_tools = vec![mcp_tool("github", "search"), mcp_tool("linear", "search")];

        let aliases = provider_action_aliases(&phase);

        assert_eq!(aliases.len(), 2);
        assert_ne!(aliases[0].alias, aliases[1].alias);
        let github = aliases
            .iter()
            .find(|alias| alias.identity == "mcp:github/search")
            .expect("github alias");
        let linear = aliases
            .iter()
            .find(|alias| alias.identity == "mcp:linear/search")
            .expect("linear alias");
        assert!(github.alias.starts_with("mcp_tool_search_"));
        assert!(linear.alias.starts_with("mcp_tool_search_"));
        assert_eq!(github.mcp_server.as_deref(), Some("github"));
        assert_eq!(github.mcp_tool.as_deref(), Some("search"));
        assert_eq!(linear.mcp_server.as_deref(), Some("linear"));
        assert_eq!(linear.mcp_tool.as_deref(), Some("search"));
    }

    #[test]
    fn memory_read_provider_aliases_split_by_flat_argument_shape() {
        let mut collection = memory_space("@zack/m16-reference-memory", "notes", ["note"]);
        collection.record_types[0].content_schema = json!({
            "type": "object",
            "properties": {
                "tag": { "type": "string" }
            }
        });
        collection.retrieval_modes = vec![
            MemoryRetrievalMode::Key,
            MemoryRetrievalMode::Chronological,
            MemoryRetrievalMode::Filter,
            MemoryRetrievalMode::FullText,
            MemoryRetrievalMode::Semantic,
        ];
        let mut document = memory_space("@zack/m16-reference-memory", "current_note", ["note"]);
        document.model = MemorySpaceModel::Document;
        document.retrieval_modes = vec![MemoryRetrievalMode::Key];
        let phase = phase_with(
            vec![
                descriptor("memory_read", "@zack/m16-reference-memory/notes"),
                descriptor("memory_read", "@zack/m16-reference-memory/current_note"),
            ],
            vec![collection, document],
        );

        let aliases = provider_action_aliases(&phase);
        let collection_shapes = aliases
            .iter()
            .filter(|alias| {
                alias.action_kind == "memory_read"
                    && alias.identity == "@zack/m16-reference-memory/notes"
            })
            .map(|alias| alias.provider_shape.as_deref().expect("provider shape"))
            .collect::<Vec<_>>();

        assert_eq!(
            collection_shapes,
            vec![
                "key_record",
                "chronological",
                "filter",
                "full_text",
                "semantic"
            ]
        );
        for alias in aliases
            .iter()
            .filter(|alias| alias.action_kind == "memory_read")
        {
            assert!(is_provider_safe_action_alias(&alias.alias));
            assert!(alias.alias.len() <= PROVIDER_ACTION_ALIAS_MAX_LEN);
        }
        assert!(aliases.iter().any(|alias| {
            alias.identity == "@zack/m16-reference-memory/notes"
                && alias.provider_shape.as_deref() == Some("chronological")
                && alias
                    .alias
                    .starts_with("memory_read_notes_chronological_note_")
        }));
        assert!(aliases.iter().any(|alias| {
            alias.identity == "@zack/m16-reference-memory/current_note"
                && alias.provider_shape.as_deref() == Some("key_document")
                && alias
                    .alias
                    .starts_with("memory_read_current_note_key_document_note_")
        }));
    }

    #[test]
    fn memory_read_provider_aliases_drop_filter_shape_when_no_filter_paths_exist() {
        let mut memory = memory_space("@zack/m16-reference-memory", "notes", ["note"]);
        memory.record_types[0].content_schema = json!({
            "type": "object",
            "properties": {}
        });
        memory.retrieval_modes = vec![
            MemoryRetrievalMode::Chronological,
            MemoryRetrievalMode::Filter,
            MemoryRetrievalMode::Semantic,
        ];
        let phase = phase_with(
            vec![descriptor(
                "memory_read",
                "@zack/m16-reference-memory/notes",
            )],
            vec![memory],
        );

        let shapes = provider_action_aliases(&phase)
            .into_iter()
            .filter(|alias| alias.action_kind == "memory_read")
            .map(|alias| alias.provider_shape.expect("provider shape"))
            .collect::<Vec<_>>();

        assert_eq!(shapes, vec!["chronological", "semantic"]);
    }

    #[test]
    fn memory_write_provider_aliases_do_not_confuse_record_type_prefixes_with_shapes() {
        let mut memory = memory_space("@zack/m16-reference-memory", "notes", ["or_upsert_note"]);
        memory.append_only = true;
        let phase = phase_with(
            vec![descriptor(
                "memory_write",
                "@zack/m16-reference-memory/notes",
            )],
            vec![memory],
        );

        let aliases = provider_action_aliases(&phase);

        assert_eq!(aliases.len(), 1);
        assert_eq!(
            aliases[0].provider_shape.as_deref(),
            Some("create_only_or_upsert_note")
        );
        assert!(
            aliases[0]
                .alias
                .starts_with("memory_write_notes_create_only_or_upsert_note_")
        );
        assert!(!aliases[0].alias.contains("create_or_upsert_"));
    }

    #[test]
    fn capability_catalog_renders_each_expanded_alias_with_matching_descriptor() {
        let mut memory = memory_space("@zack/m16-reference-memory", "notes", ["note"]);
        memory.record_types[0].content_schema = json!({
            "type": "object",
            "properties": {
                "tag": { "type": "string" }
            }
        });
        memory.retrieval_modes = vec![
            MemoryRetrievalMode::Key,
            MemoryRetrievalMode::Chronological,
            MemoryRetrievalMode::Filter,
        ];
        let phase = phase_with(
            vec![
                descriptor("phase_completion", "remember/completion"),
                descriptor("memory_read", "@zack/m16-reference-memory/notes"),
                descriptor("memory_write", "@zack/m16-reference-memory/notes"),
            ],
            vec![memory],
        );

        let prompt = assemble_logical_prompt(PromptAssemblyInput {
            purpose: PromptAssemblyPurpose::Phase,
            phase_id: "remember",
            phase_objective: "Remember useful details.",
            explicit_outcomes: &[outcome("done", "Finish the phase successfully.")],
            run_input: "exercise aliases",
            consumer_context: None,
            prior_phase_results: &[],
            effective_phase: &phase,
            transcript: &[],
            repair_feedback: None,
        });
        let catalog = prompt
            .sections
            .iter()
            .find(|section| section.title == EFFECTIVE_CAPABILITY_CATALOG_SECTION_TITLE)
            .expect("catalog section")
            .content
            .clone();

        assert_eq!(prompt.action_aliases.len(), 7);
        assert_eq!(catalog.lines().count(), prompt.action_aliases.len());
        for alias in &prompt.action_aliases {
            assert_eq!(catalog.matches(&alias.alias).count(), 1, "{alias:?}");
            let line = catalog
                .lines()
                .find(|line| line.contains(&alias.alias))
                .expect("catalog line for alias");
            assert!(line.contains(&format!("[{}", alias.action_kind)));
            assert!(line.contains(&alias.identity));
            if let Some(provider_shape) = &alias.provider_shape {
                assert!(line.contains(&format!("({provider_shape})")));
            }
        }
        assert!(
            catalog
                .lines()
                .any(|line| line.contains("[memory_read (chronological)]"))
        );
    }

    #[test]
    fn explicit_outcome_descriptions_reach_harness_control_contract() {
        let phase = phase_with(
            vec![descriptor("phase_completion", "triage/completion")],
            vec![],
        );
        let outcomes = vec![
            outcome(
                "handoff",
                "Route the incident to another owner with enough context to continue.",
            ),
            outcome(
                "resolve",
                "Close the incident because the current phase confirmed it is resolved.",
            ),
        ];

        let prompt = assemble_logical_prompt(PromptAssemblyInput {
            purpose: PromptAssemblyPurpose::Phase,
            phase_id: "triage",
            phase_objective: "Decide the next incident owner.",
            explicit_outcomes: &outcomes,
            run_input: "triage the incident",
            consumer_context: None,
            prior_phase_results: &[],
            effective_phase: &phase,
            transcript: &[],
            repair_feedback: None,
        });
        let control = prompt
            .sections
            .iter()
            .find(|section| section.title == "HARNESS CONTROL")
            .expect("control section")
            .content
            .clone();

        assert_eq!(
            prompt.completion.explicit_outcomes,
            vec!["handoff", "resolve"]
        );
        assert_eq!(prompt.completion.authored_outcomes, outcomes);
        assert!(control.contains("This phase must complete with exactly one authored outcome"));
        assert!(control.contains(
            "- `handoff`: Route the incident to another owner with enough context to continue."
        ));
        assert!(control.contains(
            "- `resolve`: Close the incident because the current phase confirmed it is resolved."
        ));
        assert!(!control.contains("handoff, resolve"));
    }

    #[test]
    fn implicit_complete_phase_renders_parallel_short_form_without_outcome_block() {
        let phase = phase_with(
            vec![descriptor("phase_completion", "inspect/completion")],
            vec![],
        );

        let prompt = assemble_logical_prompt(PromptAssemblyInput {
            purpose: PromptAssemblyPurpose::Phase,
            phase_id: "inspect",
            phase_objective: "Inspect the request.",
            explicit_outcomes: &[],
            run_input: "inspect",
            consumer_context: None,
            prior_phase_results: &[],
            effective_phase: &phase,
            transcript: &[],
            repair_feedback: None,
        });
        let control = prompt
            .sections
            .iter()
            .find(|section| section.title == "HARNESS CONTROL")
            .expect("control section")
            .content
            .clone();

        assert!(prompt.completion.implicit_complete);
        assert!(prompt.completion.authored_outcomes.is_empty());
        assert!(control.contains("implicit outcome `complete`"));
        assert!(control.contains("final assistant text with no action may complete the phase"));
        assert!(!control.contains("exactly one authored outcome"));
    }

    #[test]
    fn harness_control_orientation_reaches_native_and_fallback_provider_text() {
        let phase = phase_with(
            vec![descriptor("phase_completion", "respond/completion")],
            vec![],
        );
        let prompt = assemble_logical_prompt(PromptAssemblyInput {
            purpose: PromptAssemblyPurpose::Phase,
            phase_id: "respond",
            phase_objective: "Respond to the operator.",
            explicit_outcomes: &[outcome("done", "The response satisfies the operator goal.")],
            run_input: "answer",
            consumer_context: None,
            prior_phase_results: &[],
            effective_phase: &phase,
            transcript: &[],
            repair_feedback: None,
        });

        let fallback = prompt.render_provider_text(true);
        let native = prompt.render_provider_text_with_native_turns(false);

        for rendered in [fallback, native] {
            assert!(rendered.contains("Execution model: This is one phase of one Run."));
            assert!(rendered.contains(
                "Run input is the operator goal; the phase objective is this phase's current responsibility."
            ));
            assert!(rendered.contains("Phase boundary: this phase's working transcript is local."));
        }
    }

    #[test]
    fn transcript_preamble_is_only_present_when_transcript_section_renders() {
        let phase = phase_with(
            vec![descriptor("phase_completion", "remember/completion")],
            vec![],
        );
        let transcript = vec![TranscriptEntry {
            kind: TranscriptEntryKind::ActionResult,
            content: json!({
                "action_kind": "agentpm_tool",
                "identity": "@zack/search",
                "result": { "ok": true }
            }),
            action_succeeded: Some(true),
        }];
        let prompt = assemble_logical_prompt(PromptAssemblyInput {
            purpose: PromptAssemblyPurpose::Phase,
            phase_id: "remember",
            phase_objective: "Remember useful details.",
            explicit_outcomes: &[outcome("done", "Finish the phase successfully.")],
            run_input: "input",
            consumer_context: None,
            prior_phase_results: &[],
            effective_phase: &phase,
            transcript: &transcript,
            repair_feedback: None,
        });

        let fallback = prompt.render_provider_text(true);
        assert!(fallback.contains(
            "This phase-local transcript is authoritative for actions and results already executed in the current phase."
        ));

        let native = prompt.render_provider_text_with_native_turns(false);
        assert!(!native.contains(CURRENT_PHASE_LOCAL_TRANSCRIPT_SECTION_TITLE));
        assert!(!native.contains("This phase-local transcript is authoritative"));
    }

    #[test]
    fn cross_phase_state_keeps_all_phase_stubs_and_recent_output_detail() {
        let phase = phase_with(
            vec![descriptor("phase_completion", "remember/completion")],
            vec![],
        );
        let prior = (1..=8)
            .map(|step| {
                let output = format!("phase {step} {}", "detail ".repeat(90));
                phase_result(step, &format!("phase-{step}"), "done", Some(json!(output)))
            })
            .collect::<Vec<_>>();

        let prompt = assemble_logical_prompt(PromptAssemblyInput {
            purpose: PromptAssemblyPurpose::Phase,
            phase_id: "remember",
            phase_objective: "Remember useful details.",
            explicit_outcomes: &[outcome("done", "Finish the phase successfully.")],
            run_input: "input",
            consumer_context: None,
            prior_phase_results: &prior,
            effective_phase: &phase,
            transcript: &[],
            repair_feedback: None,
        });
        let cross_phase = prompt
            .sections
            .iter()
            .find(|section| section.title == "CROSS-PHASE STATE")
            .expect("cross-phase section")
            .content
            .clone();

        assert!(cross_phase.contains(
            "cross-phase state: compact handoff from earlier phases, not their transcripts"
        ));
        assert!(cross_phase.contains("Prior outputs carry conclusions forward"));
        assert!(cross_phase.contains("- step 1 phase `phase-1` outcome `done`"));
        assert!(cross_phase.contains("- step 8 phase `phase-8` outcome `done`"));
        assert!(cross_phase.contains("phase 8 detail"));
        assert!(
            cross_phase.contains(
                "output: [omitted: cross-phase detail budget reserved for more recent phases]"
            ),
            "{cross_phase}"
        );
        assert!(cross_phase.contains("[cross-phase output detail marker:"));
        assert!(
            prompt
                .diagnostics
                .iter()
                .any(|diagnostic| diagnostic.contains("cross-phase budget:"))
        );
    }

    #[test]
    fn cross_phase_state_stubs_oversized_output_without_cutting_prose() {
        let phase = phase_with(
            vec![descriptor("phase_completion", "remember/completion")],
            vec![],
        );
        let oversized = format!("the answer is {}", "not ready ".repeat(700));
        let prior = vec![phase_result(
            1,
            "assess",
            "done",
            Some(json!(oversized.clone())),
        )];

        let prompt = assemble_logical_prompt(PromptAssemblyInput {
            purpose: PromptAssemblyPurpose::Phase,
            phase_id: "remember",
            phase_objective: "Remember useful details.",
            explicit_outcomes: &[outcome("done", "Finish the phase successfully.")],
            run_input: "input",
            consumer_context: None,
            prior_phase_results: &prior,
            effective_phase: &phase,
            transcript: &[],
            repair_feedback: None,
        });
        let cross_phase = prompt
            .sections
            .iter()
            .find(|section| section.title == "CROSS-PHASE STATE")
            .expect("cross-phase section")
            .content
            .clone();

        assert!(cross_phase.contains("- step 1 phase `assess` outcome `done`"));
        assert!(cross_phase.contains("output: [omitted: exceeds per-phase output cap]"));
        assert!(!cross_phase.contains(&oversized));
    }

    #[test]
    fn cross_phase_state_renders_bounded_action_ledger_with_visible_marker() {
        let phase = phase_with(
            vec![descriptor("phase_completion", "remember/completion")],
            vec![],
        );
        let mut result = phase_result(1, "assess", "done", Some(json!("assessment complete")));
        result.action_ledger = (0..40)
            .map(|index| PhaseActionLedgerEntry {
                action_kind: "agentpm_tool".into(),
                identity: "@zack/search".into(),
                argument_digest: format!("query=\"launch readiness {index}\""),
                status: "completed".into(),
            })
            .collect();
        let prior = vec![result];

        let prompt = assemble_logical_prompt(PromptAssemblyInput {
            purpose: PromptAssemblyPurpose::Phase,
            phase_id: "remember",
            phase_objective: "Remember useful details.",
            explicit_outcomes: &[outcome("done", "Finish the phase successfully.")],
            run_input: "input",
            consumer_context: None,
            prior_phase_results: &prior,
            effective_phase: &phase,
            transcript: &[],
            repair_feedback: None,
        });
        let cross_phase = prompt
            .sections
            .iter()
            .find(|section| section.title == "CROSS-PHASE STATE")
            .expect("cross-phase section")
            .content
            .clone();

        assert!(cross_phase.contains("cross-phase action ledger: history only"));
        assert!(cross_phase.contains("action ledger:"));
        assert!(cross_phase.contains(
            "agentpm_tool @zack/search args: query=\"launch readiness 0\" status: completed"
        ));
        assert!(cross_phase.contains("[cross-phase action ledger marker:"));
        assert!(cross_phase.contains("entries omitted by per-phase ledger floor"));
        assert!(cross_phase.contains("output: \"assessment complete\""));
        assert!(
            prompt
                .diagnostics
                .iter()
                .any(|diagnostic| diagnostic.contains("ledger entries rendered"))
        );
    }

    #[test]
    fn cross_phase_state_redacts_secret_fields_before_rendering_prompt_text() {
        let phase = phase_with(
            vec![descriptor("phase_completion", "remember/completion")],
            vec![],
        );
        let prior = vec![phase_result(
            1,
            "inspect",
            "done",
            Some(json!({
                "answer": "ready",
                "api_secret": "raw-secret-marker",
                "partition_key": "tenant-2026"
            })),
        )];

        let prompt = assemble_logical_prompt(PromptAssemblyInput {
            purpose: PromptAssemblyPurpose::Phase,
            phase_id: "remember",
            phase_objective: "Remember useful details.",
            explicit_outcomes: &[outcome("done", "Finish the phase successfully.")],
            run_input: "input",
            consumer_context: None,
            prior_phase_results: &prior,
            effective_phase: &phase,
            transcript: &[],
            repair_feedback: None,
        });
        let cross_phase = prompt
            .sections
            .iter()
            .find(|section| section.title == "CROSS-PHASE STATE")
            .expect("cross-phase section")
            .content
            .clone();

        assert!(cross_phase.contains("\"answer\":\"ready\""));
        assert!(cross_phase.contains("\"api_secret\":\"[secret redacted]\""));
        assert!(cross_phase.contains("\"partition_key\":\"tenant-2026\""));
        assert!(!cross_phase.contains("raw-secret-marker"));
        assert!(!prompt.render_text().contains("raw-secret-marker"));
    }

    #[test]
    fn current_phase_transcript_redacts_secret_fields_before_rendering_prompt_text() {
        let phase = phase_with(
            vec![descriptor("phase_completion", "remember/completion")],
            vec![],
        );
        let transcript = vec![TranscriptEntry {
            kind: TranscriptEntryKind::ActionResult,
            content: json!({
                "action_kind": "agentpm_tool",
                "identity": "@zack/search",
                "result": {
                    "summary": "ready",
                    "api_secret": "raw-secret-marker",
                    "partition_key": "tenant-2026"
                }
            }),
            action_succeeded: Some(true),
        }];

        let prompt = assemble_logical_prompt(PromptAssemblyInput {
            purpose: PromptAssemblyPurpose::Phase,
            phase_id: "remember",
            phase_objective: "Remember useful details.",
            explicit_outcomes: &[outcome("done", "Finish the phase successfully.")],
            run_input: "input",
            consumer_context: None,
            prior_phase_results: &[],
            effective_phase: &phase,
            transcript: &transcript,
            repair_feedback: None,
        });
        let rendered = prompt.render_text();

        assert!(rendered.contains("\"summary\":\"ready\""));
        assert!(rendered.contains("\"api_secret\":\"[secret redacted]\""));
        assert!(rendered.contains("\"partition_key\":\"tenant-2026\""));
        assert!(!rendered.contains("raw-secret-marker"));
    }

    #[test]
    fn native_model_request_turns_redact_secret_fields_before_provider_egress() {
        let transcript = vec![TranscriptEntry {
            kind: TranscriptEntryKind::ActionResult,
            content: json!({
                "action_kind": "agentpm_tool",
                "identity": "@zack/search",
                "provider_call_id": "call-1",
                "provider_alias": "search",
                "provider_arguments": {
                    "query": "release readiness",
                    "apiKey": "raw-camel-secret",
                    "idempotency_key": "operation-123"
                },
                "result": {
                    "summary": "ready",
                    "api_secret": "raw-secret-marker",
                    "private_key": "raw-private-key",
                    "privateKey": "raw-private-key-camel",
                    "partition_key": "tenant-2026",
                    "partitionKey": "tenant-camel-2026"
                }
            }),
            action_succeeded: Some(true),
        }];

        let turns = model_request_turns(&transcript);
        let rendered = serde_json::to_string(&turns).unwrap();

        assert!(rendered.contains("\"api_secret\":\"[secret redacted]\""));
        assert!(rendered.contains("\"apiKey\":\"[secret redacted]\""));
        assert!(rendered.contains("\"private_key\":\"[secret redacted]\""));
        assert!(rendered.contains("\"privateKey\":\"[secret redacted]\""));
        assert!(rendered.contains("\"idempotency_key\":\"operation-123\""));
        assert!(rendered.contains("\"partition_key\":\"tenant-2026\""));
        assert!(rendered.contains("\"partitionKey\":\"tenant-camel-2026\""));
        assert!(!rendered.contains("raw-secret-marker"));
        assert!(!rendered.contains("raw-camel-secret"));
        assert!(!rendered.contains("raw-private-key"));
        assert!(!rendered.contains("raw-private-key-camel"));
    }

    #[test]
    fn native_model_request_turns_redact_non_string_transcript_content() {
        let transcript = vec![
            TranscriptEntry {
                kind: TranscriptEntryKind::UserInput,
                content: json!({
                    "request": "inspect tenant",
                    "api_secret": "raw-user-secret",
                    "partition_key": "tenant-2026"
                }),
                action_succeeded: None,
            },
            TranscriptEntry {
                kind: TranscriptEntryKind::Assistant,
                content: json!({
                    "answer": "ready",
                    "apiKey": "raw-assistant-secret",
                    "idempotency_key": "operation-123"
                }),
                action_succeeded: None,
            },
            TranscriptEntry {
                kind: TranscriptEntryKind::RepairFeedback,
                content: json!({
                    "message": "retry with valid output",
                    "private_key": "raw-repair-secret",
                    "signingKey": "raw-signing-secret",
                    "sort_key": "created_at",
                    "sortKey": "created_at_camel"
                }),
                action_succeeded: None,
            },
        ];

        let turns = model_request_turns(&transcript);

        let ModelRequestTurn::UserInput {
            content: user_content,
        } = &turns[0]
        else {
            panic!("expected user turn");
        };
        assert!(user_content.contains("\"api_secret\":\"[secret redacted]\""));
        assert!(user_content.contains("\"partition_key\":\"tenant-2026\""));
        assert!(!user_content.contains("raw-user-secret"));

        let ModelRequestTurn::AssistantContent {
            content: assistant_content,
        } = &turns[1]
        else {
            panic!("expected assistant turn");
        };
        assert!(assistant_content.contains("\"apiKey\":\"[secret redacted]\""));
        assert!(assistant_content.contains("\"idempotency_key\":\"operation-123\""));
        assert!(!assistant_content.contains("raw-assistant-secret"));

        let ModelRequestTurn::RepairFeedback {
            content: repair_content,
        } = &turns[2]
        else {
            panic!("expected repair turn");
        };
        assert!(repair_content.contains("\"private_key\":\"[secret redacted]\""));
        assert!(repair_content.contains("\"signingKey\":\"[secret redacted]\""));
        assert!(repair_content.contains("\"sort_key\":\"created_at\""));
        assert!(repair_content.contains("\"sortKey\":\"created_at_camel\""));
        assert!(!repair_content.contains("raw-repair-secret"));
        assert!(!repair_content.contains("raw-signing-secret"));
    }

    #[test]
    fn memory_alias_truncation_preserves_space_and_fixed_record_type() {
        let memory = memory_space(
            "@very-long-scope/very-long-package-name-that-should-not-dominate",
            "launch_readiness_notes",
            ["note"],
        );
        let phase = phase_with(
            vec![descriptor(
                "memory_write",
                "@very-long-scope/very-long-package-name-that-should-not-dominate/launch_readiness_notes",
            )],
            vec![memory],
        );

        let alias = &provider_action_aliases(&phase)[0].alias;

        assert!(is_provider_safe_action_alias(alias));
        assert!(alias.len() <= 64);
        assert!(alias.contains("memory_write"));
        assert!(alias.contains("launch_readiness"));
        assert!(alias.contains("create"));
        assert!(alias.contains("note"));
    }

    #[test]
    fn memory_alias_truncation_keeps_fixed_record_type_when_space_is_long() {
        let memory = memory_space(
            "@zack/m16a-memory-package-with-long-alias-truncation-name",
            "conversation_state_notes_with_intentionally_long_alias_tail",
            ["note"],
        );
        let phase = phase_with(
            vec![descriptor(
                "memory_write",
                "@zack/m16a-memory-package-with-long-alias-truncation-name/conversation_state_notes_with_intentionally_long_alias_tail",
            )],
            vec![memory],
        );

        let alias = &provider_action_aliases(&phase)[0].alias;

        assert!(is_provider_safe_action_alias(alias));
        assert!(alias.len() <= 64);
        assert!(alias.starts_with("memory_write_conversation_state_create_or_upsert_"));
        assert!(alias.contains("note"));
    }

    #[test]
    fn memory_read_alias_truncation_preserves_shape_and_fixed_record_type() {
        let mut memory = memory_space(
            "@zack/m16a-memory-package-with-long-alias-truncation-name",
            "conversation_state_notes_with_intentionally_long_alias_tail",
            ["note"],
        );
        memory.retrieval_modes = vec![MemoryRetrievalMode::Chronological];
        let phase = phase_with(
            vec![descriptor(
                "memory_read",
                "@zack/m16a-memory-package-with-long-alias-truncation-name/conversation_state_notes_with_intentionally_long_alias_tail",
            )],
            vec![memory],
        );

        let alias = &provider_action_aliases(&phase)[0].alias;

        assert!(is_provider_safe_action_alias(alias));
        assert!(alias.len() <= PROVIDER_ACTION_ALIAS_MAX_LEN);
        assert!(alias.starts_with("memory_read_conversation_state_notes_chronological_note_"));
    }

    #[test]
    fn alias_truncation_prefers_component_boundaries_for_all_action_kinds() {
        let phase = phase_with(
            vec![descriptor(
                "external_mcp_tool",
                "incident-data/very-long-server-name-with-very-long-tool-name-that-should-drop-tail",
            )],
            vec![],
        );

        let alias = &provider_action_aliases(&phase)[0].alias;

        assert!(is_provider_safe_action_alias(alias));
        assert_eq!(alias.len(), 64);
        assert!(alias.starts_with("mcp_tool_very_long_server_name_with_very_long_tool_name_"));
        assert!(!alias.contains("nam_"));
    }

    #[test]
    fn alias_truncation_shortens_low_priority_parts_before_required_parts() {
        let memory = memory_space(
            "@very-long-scope/package-signal-that-should-shorten-first",
            "conversation_state",
            ["note"],
        );
        let phase = phase_with(
            vec![descriptor(
                "memory_write",
                "@very-long-scope/package-signal-that-should-shorten-first/conversation_state",
            )],
            vec![memory],
        );

        let alias = &provider_action_aliases(&phase)[0].alias;

        assert!(is_provider_safe_action_alias(alias));
        assert!(alias.len() <= 64);
        assert!(alias.starts_with("memory_write_conversation_state_create_or_upsert_"));
        assert!(alias.contains("note"));
        assert!(!alias.contains("package_signal_th"));
    }

    #[test]
    fn ordered_turns_preserve_every_transcript_entry_kind_and_call_correlation() {
        let transcript = vec![
            TranscriptEntry {
                kind: TranscriptEntryKind::UserInput,
                content: json!("write then read"),
                action_succeeded: None,
            },
            TranscriptEntry {
                kind: TranscriptEntryKind::Assistant,
                content: json!("I will write a note."),
                action_succeeded: None,
            },
            TranscriptEntry {
                kind: TranscriptEntryKind::ActionResult,
                content: json!({
                    "action_kind": "memory_write",
                    "identity": "@zack/memory/notes",
                    "provider_call_id": "call_1",
                    "provider_alias": "memory_write_notes_note_abcd1234",
                    "provider_arguments": {
                        "operation": "create",
                        "record_type": "note",
                        "content": { "body": "launch" }
                    },
                    "result": { "ok": true, "record_id": "mem-1" }
                }),
                action_succeeded: Some(true),
            },
            TranscriptEntry {
                kind: TranscriptEntryKind::RepairFeedback,
                content: json!("retry with query"),
                action_succeeded: None,
            },
        ];

        let turns = model_request_turns(&transcript);

        assert!(matches!(
            &turns[0],
            ModelRequestTurn::UserInput { content } if content == "write then read"
        ));
        assert!(matches!(
            &turns[1],
            ModelRequestTurn::AssistantContent { content } if content == "I will write a note."
        ));
        assert!(matches!(
            &turns[2],
            ModelRequestTurn::SemanticActionCall {
                provider_call_id: Some(provider_call_id),
                provider_alias: Some(provider_alias),
                action_kind,
                identity,
                ..
            } if provider_call_id == "call_1"
                && provider_alias == "memory_write_notes_note_abcd1234"
                && action_kind == "memory_write"
                && identity == "@zack/memory/notes"
        ));
        assert!(matches!(
            &turns[3],
            ModelRequestTurn::SemanticActionResult {
                provider_call_id: Some(provider_call_id),
                action_kind,
                identity,
                action_succeeded: Some(true),
                ..
            } if provider_call_id == "call_1"
                && action_kind == "memory_write"
                && identity == "@zack/memory/notes"
        ));
        assert!(matches!(
            &turns[4],
            ModelRequestTurn::RepairFeedback { content } if content == "retry with query"
        ));
    }

    #[test]
    fn ordered_turns_do_not_emit_orphaned_native_result_without_provider_alias() {
        let transcript = vec![TranscriptEntry {
            kind: TranscriptEntryKind::ActionResult,
            content: json!({
                "action_kind": "agentpm_tool",
                "identity": "@zack/search",
                "provider_call_id": "call_orphan",
                "result": { "ok": true }
            }),
            action_succeeded: Some(true),
        }];

        let turns = model_request_turns(&transcript);

        assert_eq!(turns.len(), 1);
        assert!(matches!(
            &turns[0],
            ModelRequestTurn::SemanticActionResult {
                provider_call_id: None,
                action_kind,
                identity,
                action_succeeded: Some(true),
                ..
            } if action_kind == "agentpm_tool" && identity == "@zack/search"
        ));
    }

    #[test]
    fn provider_native_prompt_omits_turn_backed_history_but_diagnostic_render_keeps_it() {
        let phase = phase_with(
            vec![descriptor("phase_completion", "remember/completion")],
            vec![],
        );
        let transcript = vec![
            TranscriptEntry {
                kind: TranscriptEntryKind::UserInput,
                content: json!("multi-line\nrun input"),
                action_succeeded: None,
            },
            TranscriptEntry {
                kind: TranscriptEntryKind::RepairFeedback,
                content: json!("repair once"),
                action_succeeded: None,
            },
        ];
        let prompt = assemble_logical_prompt(PromptAssemblyInput {
            purpose: PromptAssemblyPurpose::Phase,
            phase_id: "remember",
            phase_objective: "Remember useful details.",
            explicit_outcomes: &[outcome("done", "Finish the phase successfully.")],
            run_input: "multi-line\nrun input",
            consumer_context: Some(&ConsumerContextSnapshot {
                state: "NotConfigured".into(),
                file: None,
                path: None,
                content: None,
                byte_size: None,
                approximate_tokens: None,
                sha256: None,
            }),
            prior_phase_results: &[],
            effective_phase: &phase,
            transcript: &transcript,
            repair_feedback: Some("repair once"),
        });

        let diagnostic = prompt.render_text();
        assert!(diagnostic.contains(CURRENT_PHASE_LOCAL_TRANSCRIPT_SECTION_TITLE));
        assert!(diagnostic.contains("Run input:\nmulti-line\nrun input"));
        assert!(diagnostic.contains("Repair feedback from previous turn: repair once"));

        let provider = prompt.render_provider_text_with_native_turns(false);
        assert!(!provider.contains(CURRENT_PHASE_LOCAL_TRANSCRIPT_SECTION_TITLE));
        assert!(!provider.contains("Run input:\nmulti-line\nrun input"));
        assert!(!provider.contains("Repair feedback from previous turn: repair once"));
        assert!(provider.contains("Consumer Context snapshot:"));
        assert!(!provider.contains(EFFECTIVE_CAPABILITY_CATALOG_SECTION_TITLE));
    }

    #[test]
    fn persistence_review_control_guidance_names_exact_memory_target_selection() {
        let phase = phase_with(
            vec![
                descriptor("memory_write", "@zack/memory/notes"),
                descriptor("memory_write", "@zack/memory/current_note"),
                descriptor("persistence_review_complete", "harness/persistence_review"),
            ],
            vec![
                memory_space("@zack/memory", "notes", ["note"]),
                memory_space("@zack/memory", "current_note", ["note"]),
            ],
        );
        let aliases = provider_action_aliases(&phase);
        assert!(aliases.iter().any(|alias| {
            alias.action_kind == "memory_write"
                && alias.identity == "@zack/memory/notes"
                && alias.provider_shape.as_deref() == Some("create_or_upsert_note")
                && alias
                    .alias
                    .starts_with("memory_write_notes_create_or_upsert_note_")
        }));
        assert!(aliases.iter().any(|alias| {
            alias.action_kind == "memory_write"
                && alias.identity == "@zack/memory/current_note"
                && alias.provider_shape.as_deref() == Some("create_or_upsert_note")
                && alias
                    .alias
                    .starts_with("memory_write_current_note_create_or_upsert_")
        }));
        assert!(
            aliases
                .iter()
                .any(|alias| alias.alias == "persistence_review_complete")
        );
        let prompt = assemble_logical_prompt(PromptAssemblyInput {
            purpose: PromptAssemblyPurpose::MemoryWriteReview {
                point: "phase_end",
                pending_outcome: "done",
            },
            phase_id: "remember",
            phase_objective: "Remember useful details.",
            explicit_outcomes: &[outcome("done", "Finish the phase successfully.")],
            run_input: "input",
            consumer_context: None,
            prior_phase_results: &[],
            effective_phase: &phase,
            transcript: &[],
            repair_feedback: None,
        });

        let text = prompt.render_text();
        assert!(text.contains(PERSISTENCE_REVIEW_TARGET_SELECTION_CONTROL));
        assert!(text.contains("persistence_review_complete"));
    }
}
