//! Select capabilities through their declaring owner's edges, never cache order.
use super::*;
use crate::manifest::LoopManifest;

pub(crate) fn runtime_identity(
    package: &ResolvedPackageInfo,
    graph: &BTreeMap<String, ResolvedPackageInfo>,
) -> String {
    // This identifier distinguishes versions, not sources. Owner selection must
    // reject ambiguous same-kind/name/version sources; the dispatcher also rejects
    // duplicate runtime identities. Supporting both sources would require a
    // source-aware identifier before either safeguard can be relaxed.
    if graph
        .values()
        .filter(|p| p.kind == package.kind && p.name == package.name)
        .count()
        > 1
    {
        format!("{}@{}", package.name, package.version)
    } else {
        package.name.clone()
    }
}

pub(crate) fn select_binding<'a>(
    graph: &'a BTreeMap<String, ResolvedPackageInfo>,
    keys: &[String],
    kind: PackageKind,
    reference: &str,
) -> std::result::Result<&'a ResolvedPackageInfo, String> {
    let (name, version) = package_ref_string_parts(reference);
    let matches = keys
        .iter()
        .filter_map(|key| graph.get(key))
        .filter(|p| p.kind == kind && p.name == name && (version == "*" || p.version == version))
        .collect::<Vec<_>>();
    match matches.as_slice() {
        [package] => Ok(package),
        [] => Err(format!(
            "Binding `{reference}` has no matching declared, selected {} dependency.",
            kind.as_str()
        )),
        _ => Err(format!(
            "Binding `{reference}` is ambiguous between {}. Select an exact version in an APDS version supporting explicit bindings.",
            matches
                .iter()
                .map(|p| p.key.as_str())
                .collect::<Vec<_>>()
                .join(", ")
        )),
    }
}

pub(crate) fn resolve_bindings(
    agent: &ResolvedAgentRoot,
    authored: &AgentBindings,
    graph: &BTreeMap<String, ResolvedPackageInfo>,
    candidate: bool,
    diagnostics: &mut Vec<PreflightDiagnostic>,
) -> AgentBindings {
    let mut bindings = authored.clone();
    let mut resolve =
        |reference: &mut String, kind, keys: &[String], scope: &str| match select_binding(
            graph, keys, kind, reference,
        ) {
            Ok(package) => *reference = runtime_identity(package, graph),
            Err(error) => push_diag(
                diagnostics,
                PreflightDiagnosticSeverity::Fatal,
                "unresolved_capability_binding",
                format!("{scope}: {error}"),
                Some(format!("/bindings/{scope}")),
            ),
        };
    let scopes = bindings
        .global
        .iter_mut()
        .map(|scope| ("global".to_string(), scope))
        .chain(
            bindings
                .phases
                .iter_mut()
                .map(|(phase, scope)| (format!("phases/{phase}"), scope)),
        );
    for (label, scope) in scopes {
        let eligible_tools =
            eligible_tool_keys(agent, authored, label.strip_prefix("phases/"), graph);
        for reference in &mut scope.tools {
            let keys = if candidate && crate::manifest::graph_exact_binding(reference) {
                &eligible_tools
            } else {
                &agent.tools
            };
            resolve(reference, PackageKind::Tool, keys, &label);
        }
        for (references, kind, keys) in [
            (&mut scope.skills, PackageKind::Skill, &agent.skills),
            (
                &mut scope.knowledge,
                PackageKind::Knowledge,
                &agent.knowledge,
            ),
            (&mut scope.profiles, PackageKind::Profile, &agent.profiles),
        ] {
            for reference in references {
                resolve(reference, kind, keys, &label);
            }
        }
        for binding in &mut scope.memory {
            resolve(
                &mut binding.package,
                PackageKind::Memory,
                &agent.memory,
                &label,
            );
        }
    }
    for surface in &mut bindings.mcp {
        for reference in &mut surface.tools {
            resolve(reference, PackageKind::Tool, &agent.tools, "mcp");
        }
    }
    bindings
}

pub(crate) fn eligible_tool_keys(
    agent: &ResolvedAgentRoot,
    bindings: &AgentBindings,
    phase: Option<&str>,
    graph: &BTreeMap<String, ResolvedPackageInfo>,
) -> Vec<String> {
    let mut keys = agent.tools.iter().cloned().collect::<BTreeSet<_>>();
    for scope in bindings
        .global
        .iter()
        .chain(phase.and_then(|p| bindings.phases.get(p)))
    {
        for reference in &scope.skills {
            if let Ok(skill) = select_binding(graph, &agent.skills, PackageKind::Skill, reference) {
                keys.extend(
                    skill
                        .dependencies
                        .iter()
                        .filter(|key| graph.get(*key).is_some_and(|p| p.kind == PackageKind::Tool))
                        .cloned(),
                );
            }
        }
    }
    keys.into_iter().collect()
}

/// Multiple exact paths establish provenance, not author consent to expose
/// competing versions to a model. Require explicit applicable bindings for all
/// versions, without replacing any direct/global/Skill dependency edge.
pub(crate) fn validate_phase_tool_collisions(
    agent: &ResolvedAgentRoot,
    authored: &AgentBindings,
    candidate: bool,
    loop_manifest: &LoopManifest,
    graph: &BTreeMap<String, ResolvedPackageInfo>,
    capabilities: &[StaticCapabilityCandidate],
    diagnostics: &mut Vec<PreflightDiagnostic>,
) {
    for phase in &loop_manifest.r#loop.phases {
        if phase.access.as_ref().and_then(|a| a.tools) == Some(false) {
            continue;
        }
        let phase_scope = format!("phase:{}", phase.id);
        let mut groups = BTreeMap::<&str, BTreeMap<&str, &ResolvedPackageInfo>>::new();
        for capability in capabilities
            .iter()
            .filter(|c| c.kind == "tool" && (c.scope == "global" || c.scope == phase_scope))
        {
            for package in graph.values().filter(|p| {
                p.kind == PackageKind::Tool && runtime_identity(p, graph) == capability.identity
            }) {
                groups
                    .entry(&package.name)
                    .or_default()
                    .insert(&package.key, package);
            }
        }
        let eligible = eligible_tool_keys(agent, authored, Some(&phase.id), graph);
        let explicit = authored
            .global
            .iter()
            .chain(authored.phases.get(&phase.id))
            .flat_map(|s| &s.tools)
            .filter(|r| candidate && crate::manifest::graph_exact_binding(r))
            .filter_map(|r| select_binding(graph, &eligible, PackageKind::Tool, r).ok())
            .map(|p| p.key.as_str())
            .collect::<BTreeSet<_>>();
        for (name, packages) in groups {
            if packages.len() <= 1 || packages.keys().all(|key| explicit.contains(key)) {
                continue;
            }
            push_diag(
                diagnostics,
                PreflightDiagnosticSeverity::Fatal,
                "ambiguous_locked_component",
                format!(
                    "Tool `{name}` has multiple applicable versions/sources in phase `{}`: {}. Bind every intended version explicitly under a supporting APDS contract, or separate their scopes. A Skill's dependency is not replaced by a direct binding, and generated action names do not resolve this ambiguity.",
                    phase.id,
                    packages
                        .values()
                        .map(|p| format!("{}@{} [{}]", p.name, p.version, p.key))
                        .collect::<Vec<_>>()
                        .join(", ")
                ),
                Some(format!("/bindings/phases/{}", phase.id)),
            );
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn exact_version_does_not_hide_distinct_sources_or_wrong_kinds() {
        let package = |key: &str, kind| ResolvedPackageInfo {
            dependencies: Vec::new(),
            key: key.into(),
            kind,
            name: "@fixture/marker".into(),
            version: "1.0.0".into(),
            root: PathBuf::from(key),
        };
        let graph = BTreeMap::from([
            ("source-a".into(), package("source-a", PackageKind::Tool)),
            ("source-b".into(), package("source-b", PackageKind::Tool)),
            (
                "wrong-kind".into(),
                package("wrong-kind", PackageKind::Skill),
            ),
        ]);
        assert!(
            select_binding(
                &graph,
                &["source-a".into(), "source-b".into()],
                PackageKind::Tool,
                "@fixture/marker@1.0.0"
            )
            .unwrap_err()
            .contains("ambiguous")
        );
        assert!(
            select_binding(
                &graph,
                &["wrong-kind".into()],
                PackageKind::Tool,
                "@fixture/marker@1.0.0"
            )
            .is_err()
        );
        assert_eq!(
            select_binding(
                &graph,
                &["source-b".into()],
                PackageKind::Tool,
                "@fixture/marker"
            )
            .unwrap()
            .root,
            PathBuf::from("source-b")
        );
    }
}
