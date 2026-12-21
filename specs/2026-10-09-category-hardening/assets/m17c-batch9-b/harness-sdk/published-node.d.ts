type HarnessJsonPrimitive = string | number | boolean | null;
type HarnessJsonValue = HarnessJsonPrimitive | {
    [key: string]: HarnessJsonValue;
} | HarnessJsonValue[];
type HarnessFrameKind = 'request' | 'response' | 'event' | 'error';
type HarnessHookId = 'before_model_request' | 'before_tool_selection' | 'before_tool_call' | 'before_knowledge_request' | 'after_knowledge_retrieval' | 'before_memory_read' | 'before_memory_write' | 'before_memory_operation';
type HarnessServiceRole = 'model' | 'embedding' | 'hook' | 'knowledge' | 'memory' | 'approval';
type HarnessMachineFrame = {
    protocol: 'agentpm-harness-machine';
    version: 1;
    kind: HarnessFrameKind;
    id?: string;
    method?: string;
    payload?: HarnessJsonValue;
    error?: HarnessMachineError;
};
type HarnessMachineError = {
    code: string;
    message: string;
};
type HarnessEvent = {
    event_type?: string;
    payload?: HarnessJsonValue;
    [key: string]: HarnessJsonValue | undefined;
};
/** Exact APDS identity advertised by the running CLI, distinct from protocol version. */
type HarnessSupportedStandard = {
    id: string;
    version: string;
};
type HarnessPreflightReport = {
    status?: string;
    supported_standards?: HarnessSupportedStandard[];
    apds?: HarnessJsonValue;
    harness_support?: string;
    local_readiness?: string;
    diagnostics?: HarnessJsonValue[];
};
type HarnessPreflightResult = {
    status?: string;
    supported_standards?: HarnessSupportedStandard[];
    /** Current CLI preflight response envelope; retained without flattening. */
    report?: HarnessPreflightReport;
    [key: string]: HarnessJsonValue | undefined;
};
type HarnessRunResult = {
    status: string;
    output?: HarnessJsonValue;
    report?: HarnessJsonValue;
};
type HarnessSessionInfo = {
    session?: HarnessJsonValue;
    preflight?: HarnessPreflightResult;
    required_host_services?: HostServiceRegistration[];
    [key: string]: unknown;
};
type HostServiceRegistration = {
    role: HarnessServiceRole;
    registry_id: string;
};
type HostServiceRegistrationResult = {
    registered: boolean;
    service: HostServiceRegistration;
    active: boolean;
    reason?: string | null;
    [key: string]: unknown;
};
type HarnessClientOptions = {
    agentpmPath?: string;
    args?: string[];
    /**
     * Agent selector passed to `agentpm harness`.
     *
     * This may be a local Agent name from the workspace lock, such as `consumer-1`, or an
     * installed Agent package ref, such as `@scope/name@1.2.3`. Omit it to use
     * Harness workspace discovery/default Agent selection.
     */
    agent?: string;
    configPath?: string;
    stateDir?: string;
    scopes?: Record<string, string>;
    cwd?: string;
    env?: Record<string, string>;
};
type HostServiceRequest = {
    role: HarnessServiceRole;
    registryId: string;
    method: string;
    payload: HarnessJsonValue;
};
type HostServiceHandler = (request: HostServiceRequest) => HarnessJsonValue | Promise<HarnessJsonValue>;
type ModelProviderCapabilities = {
    provider?: string;
    model?: string;
    models?: string[];
    semantic_actions: boolean;
    structured_output: boolean;
    multimodal_input: boolean;
    context_window_tokens?: number;
    usage_reporting: boolean;
};
type ModelProviderCapabilityOverrides = Partial<ModelProviderCapabilities> & Record<string, HarnessJsonValue | undefined>;
type EmbeddingSpaceCapability = {
    provider: string;
    model: string;
    dimensions: number;
    normalized: boolean;
};
type EmbeddingProviderCapabilities = {
    embedding_spaces: EmbeddingSpaceCapability[];
};
type KnowledgePackageRealization = {
    package: string;
    version: string;
    corpus?: string;
    ready: boolean;
};
type KnowledgeProviderCapabilities = {
    modes: string[];
    features: string[];
    packages?: KnowledgePackageRealization[];
};
type MemoryPackageRealization = {
    package: string;
    version?: string;
    ready: boolean;
};
type MemoryProviderCapabilities = {
    descriptor: HarnessJsonValue;
    packages?: MemoryPackageRealization[];
};
type MemoryRuntimeMethod = 'read' | 'write' | 'count' | 'load_operation_state' | 'store_operation_state' | 'commit_lifecycle';
type MemoryRuntimeHandler = (method: MemoryRuntimeMethod, payload: HarnessJsonValue) => HarnessJsonValue | Promise<HarnessJsonValue>;
type ApprovalCapabilities = {
    approval: true;
    cancellation?: boolean;
};
type HookCapabilities = {
    hooks: HarnessHookId[];
};
type HostProviderCapabilities = ModelProviderCapabilityOverrides | EmbeddingProviderCapabilities | KnowledgeProviderCapabilities | MemoryProviderCapabilities | Record<string, HarnessJsonValue>;
type HookContinueDecision<TPatch extends object = Record<string, HarnessJsonValue>> = {
    decision: 'continue';
    patch?: TPatch;
};
type HookRejectDecision = {
    decision: 'reject';
    reason: string;
};
type HookDecision<TPatch extends object = Record<string, HarnessJsonValue>> = HookContinueDecision<TPatch> | HookRejectDecision;
type HookHandler<TInput = HarnessJsonValue, TPatch extends object = Record<string, HarnessJsonValue>> = (input: TInput) => HookDecision<TPatch> | void | Promise<HookDecision<TPatch> | void>;
type HookPhaseSnapshot = {
    phase_id: string;
    phase_objective: string;
    completion: HarnessJsonValue;
};
type BeforeModelRequestPhase = HookPhaseSnapshot;
type BeforeModelRequestModel = {
    provider: string;
    model: string;
    options?: HarnessJsonValue;
};
type BeforeModelRequestSection = {
    number: number;
    title: string;
    content: string;
    mutable: boolean;
};
type BeforeModelRequestInput = {
    run_id: string;
    phase_execution_id: string;
    phase: BeforeModelRequestPhase;
    model?: BeforeModelRequestModel;
    sections: BeforeModelRequestSection[];
    repair_feedback?: string;
};
type BeforeModelRequestContextSection = {
    title: string;
    content: string;
};
type BeforeModelRequestPatch = {
    context_sections?: BeforeModelRequestContextSection[];
    provider_options?: Record<string, HarnessJsonValue>;
};
type BeforeModelRequestDecision = HookDecision<BeforeModelRequestPatch>;
type BeforeModelRequestHookHandler = HookHandler<BeforeModelRequestInput, BeforeModelRequestPatch>;
type BeforeToolSelectionCandidate = {
    canonical_id: string;
    description: string;
    source: string;
};
type BeforeToolSelectionInput = {
    phase: HookPhaseSnapshot;
    candidates: BeforeToolSelectionCandidate[];
};
type BeforeToolSelectionPatch = {
    candidate_ids?: string[];
};
type BeforeToolSelectionDecision = HookDecision<BeforeToolSelectionPatch>;
type BeforeToolSelectionHookHandler = HookHandler<BeforeToolSelectionInput, BeforeToolSelectionPatch>;
type BeforeToolCallInput = {
    phase_id: string;
    tool: string;
    arguments: HarnessJsonValue;
};
type BeforeToolCallPatch = {
    arguments?: HarnessJsonValue;
};
type BeforeToolCallDecision = HookDecision<BeforeToolCallPatch>;
type BeforeToolCallHookHandler = HookHandler<BeforeToolCallInput, BeforeToolCallPatch>;
type BeforeKnowledgeRequestInput = {
    phase_id: string;
    request: KnowledgeRuntimeRequest;
};
type BeforeKnowledgeRequestPatch = {
    document?: string;
    query?: string;
    top_k?: number;
    score_threshold?: number;
    return_citations?: boolean;
};
type BeforeKnowledgeRequestDecision = HookDecision<BeforeKnowledgeRequestPatch>;
type BeforeKnowledgeRequestHookHandler = HookHandler<BeforeKnowledgeRequestInput, BeforeKnowledgeRequestPatch>;
type AfterKnowledgeRetrievalInput = {
    phase_id: string;
    result: KnowledgeRuntimeResult;
};
type AfterKnowledgeRetrievalResultPatch = {
    chunk_id: string;
    source_id: string;
    text?: string;
};
type AfterKnowledgeRetrievalPatch = {
    content?: string;
    results?: AfterKnowledgeRetrievalResultPatch[];
};
type AfterKnowledgeRetrievalDecision = HookDecision<AfterKnowledgeRetrievalPatch>;
type AfterKnowledgeRetrievalHookHandler = HookHandler<AfterKnowledgeRetrievalInput, AfterKnowledgeRetrievalPatch>;
type BeforeMemoryReadInput = {
    phase_id: string;
    package: string;
    space: string;
    scope: HarnessJsonValue;
    record_id?: string;
    record_type?: string;
    query?: string;
    filter?: HarnessJsonValue;
    limit?: number;
    mode?: string;
    retrieval_modes: string[];
};
type BeforeMemoryReadPatch = {
    query?: string;
    filter?: HarnessJsonValue;
    limit?: number;
    mode?: string;
};
type BeforeMemoryReadDecision = HookDecision<BeforeMemoryReadPatch>;
type BeforeMemoryReadHookHandler = HookHandler<BeforeMemoryReadInput, BeforeMemoryReadPatch>;
type BeforeMemoryWriteInput = {
    phase_id: string;
    package: string;
    space: string;
    operation: string;
    record_type: string;
    record_id?: string;
    scope: HarnessJsonValue;
    content: HarnessJsonValue;
};
type BeforeMemoryWritePatch = {
    content?: HarnessJsonValue;
};
type BeforeMemoryWriteDecision = HookDecision<BeforeMemoryWritePatch>;
type BeforeMemoryWriteHookHandler = HookHandler<BeforeMemoryWriteInput, BeforeMemoryWritePatch>;
type BeforeMemoryOperationInput = {
    phase_id: string;
    package: string;
    operation: string;
    scope: Record<string, string>;
    source_summary: BeforeMemoryOperationSourceSummary;
};
type BeforeMemoryOperationSourceSummary = {
    operation: BeforeMemoryOperationSummary;
    referenced_spaces: string[];
    sources: BeforeMemoryOperationSource[];
};
type BeforeMemoryOperationSummary = {
    package: string;
    package_version: string;
    operation: string;
    operation_type: 'transform' | 'consolidate' | 'delete' | string;
    description: string;
    trigger: HarnessJsonValue;
    inputs: HarnessJsonValue;
    output?: HarnessJsonValue;
    targets: HarnessJsonValue;
    source_handling?: 'retain' | 'retain_until_expiration' | 'delete_after_success' | string;
    output_mode?: 'create' | 'replace_input' | string;
    preserve_provenance?: boolean;
    cascade_derived_records?: boolean;
    binding_scope: string;
};
type BeforeMemoryOperationSource = {
    space: string;
    record_type?: string;
    active_count: number;
};
type BeforeMemoryOperationPatch = {
    model_guidance?: string;
};
type BeforeMemoryOperationDecision = HookDecision<BeforeMemoryOperationPatch>;
type BeforeMemoryOperationHookHandler = HookHandler<BeforeMemoryOperationInput, BeforeMemoryOperationPatch>;
type GenericHookDecision = HookDecision;
type GenericHookHandler<TInput = HarnessJsonValue> = HookHandler<TInput>;
type ApprovalHandler = (request: HarnessJsonValue) => {
    decision: string;
} | 'approve' | 'approved' | 'deny' | 'denied' | 'pending' | Promise<string | {
    decision: string;
}>;
type ModelProviderHandler = (payload: HarnessJsonValue) => HarnessJsonValue | Promise<HarnessJsonValue>;
type EmbeddingProviderRequest = {
    provider: string;
    model: string;
    dimensions: number;
    normalized: boolean;
    text: string;
};
type EmbeddingProviderResult = number[] | {
    vector?: number[];
    values?: number[];
    provider?: string;
    model?: string;
    dimensions?: number;
    normalized?: boolean;
    [key: string]: HarnessJsonValue | undefined;
};
type EmbeddingProviderHandler = (request: EmbeddingProviderRequest) => EmbeddingProviderResult | Promise<EmbeddingProviderResult>;
type KnowledgeRequestMode = 'context_document' | 'vector_query';
type KnowledgeRuntimeRequest = {
    package: string;
    version: string;
    mode: KnowledgeRequestMode;
    document?: string;
    query?: string;
    top_k?: number;
    score_threshold?: number;
    return_citations?: boolean;
};
type KnowledgeRuntimeFailure = {
    code: string;
    message: string;
    retryable?: boolean;
};
type KnowledgeRetrievalResult = {
    rank: number;
    score: number;
    chunk_id: string;
    source_id: string;
    source_title?: string;
    source_uri?: string;
    text?: string;
    chunk_metadata?: HarnessJsonValue;
    source_metadata?: HarnessJsonValue;
};
type KnowledgeCitation = {
    chunk_id: string;
    source_id: string;
    title?: string;
    uri?: string;
};
type KnowledgeRuntimeResult = {
    ok: boolean;
    package: string;
    version: string;
    mode: KnowledgeRequestMode;
    document?: string;
    query?: string;
    content?: string;
    results?: KnowledgeRetrievalResult[];
    citations?: KnowledgeCitation[];
    error?: KnowledgeRuntimeFailure;
};
type KnowledgeRuntimeHandler = (request: KnowledgeRuntimeRequest) => KnowledgeRuntimeResult | Promise<KnowledgeRuntimeResult>;
declare const SERVICE_PROTOCOL: "agentpm-service";
declare const SERVICE_VERSION: 1;
type AgentpmServiceFrameKind = 'initialize' | 'initialized' | 'request' | 'response' | 'event' | 'error';
type AgentpmServiceError = {
    code: string;
    message: string;
    retryable?: boolean;
};
type AgentpmServiceEnvelope = {
    protocol: typeof SERVICE_PROTOCOL;
    version: typeof SERVICE_VERSION;
    kind: AgentpmServiceFrameKind;
    id?: string;
    service: HarnessServiceRole | string;
    method?: string;
    payload?: HarnessJsonValue;
    result?: HarnessJsonValue;
    error?: AgentpmServiceError;
};
type KnowledgeRuntimeProcessOptions = {
    input?: NodeJS.ReadableStream;
    output?: NodeJS.WritableStream;
    ready?: boolean;
};
declare class HarnessProtocolError extends Error {
    readonly code: string;
    constructor(error: HarnessMachineError);
}
declare function serveKnowledgeRuntimeProcess(registryId: string, handler: KnowledgeRuntimeHandler, capabilities: KnowledgeProviderCapabilities, options?: KnowledgeRuntimeProcessOptions): Promise<void>;
declare function serveMemoryRuntimeProcess(registryId: string, handler: MemoryRuntimeHandler, capabilities: MemoryProviderCapabilities, options?: KnowledgeRuntimeProcessOptions): Promise<void>;
declare class HarnessClient {
    private readonly options;
    private child;
    private buffer;
    private nextId;
    private initialized;
    private transportError;
    private readonly pending;
    private readonly services;
    private readonly registeredServiceKeys;
    private readonly registrationResults;
    private registrationFlush;
    private nextHookRegistrationId;
    private readonly events;
    private readonly waiters;
    private readonly emitter;
    constructor(options?: HarnessClientOptions);
    static create(options?: HarnessClientOptions): HarnessClient;
    start(): void;
    initialize(): Promise<HarnessSessionInfo>;
    preflight(): Promise<HarnessPreflightResult>;
    /** Undefined means the CLI did not advertise support; an empty list means none. */
    supportedStandards(): Promise<HarnessSupportedStandard[] | undefined>;
    run(input: string, payload?: Record<string, HarnessJsonValue>): Promise<HarnessRunResult>;
    startRun(input: string, payload?: Record<string, HarnessJsonValue>): Promise<HarnessRunResult>;
    cancelRun(): Promise<HarnessJsonValue>;
    invokeMemoryOperation(payload: HarnessJsonValue): Promise<HarnessJsonValue>;
    shutdown(): Promise<HarnessJsonValue>;
    stop(): void;
    onEvent(listener: (event: HarnessEvent) => void): () => void;
    onStderr(listener: (chunk: string) => void): () => void;
    waitForEvent(predicate: (event: HarnessEvent) => boolean, timeoutMs?: number): Promise<HarnessEvent>;
    eventsIterator(): AsyncIterable<HarnessEvent>;
    private waitForEventAfter;
    registerHostService(role: HarnessServiceRole, registryId: string, handler: HostServiceHandler, options?: {
        hooks?: HarnessHookId[];
        capabilities?: HarnessJsonValue;
        requestTimeoutMs?: number;
    }): this;
    hostServiceRegistration(role: HarnessServiceRole, registryId: string): HostServiceRegistrationResult | undefined;
    hostServiceRegistrations(): HostServiceRegistrationResult[];
    registerModelProvider(registryId: string, handler: ModelProviderHandler, capabilities?: ModelProviderCapabilityOverrides): this;
    registerEmbeddingProvider(registryId: string, handler: EmbeddingProviderHandler, capabilities: EmbeddingProviderCapabilities): this;
    registerKnowledgeRuntime(registryId: string, handler: KnowledgeRuntimeHandler, capabilities: KnowledgeProviderCapabilities): this;
    registerMemoryRuntime(registryId: string, handler: MemoryRuntimeHandler, capabilities: MemoryProviderCapabilities): this;
    registerHostProvider(role: 'model', registryId: string, handler: HostServiceHandler, capabilities?: ModelProviderCapabilityOverrides): this;
    registerHostProvider(role: 'embedding', registryId: string, handler: HostServiceHandler, capabilities?: EmbeddingProviderCapabilities): this;
    registerHostProvider(role: 'knowledge', registryId: string, handler: HostServiceHandler, capabilities?: KnowledgeProviderCapabilities): this;
    registerHostProvider(role: 'memory', registryId: string, handler: HostServiceHandler, capabilities?: MemoryProviderCapabilities): this;
    onBeforeModelRequest(handler: BeforeModelRequestHookHandler, options?: {
        registryId?: string;
        requestTimeoutMs?: number;
    }): this;
    onBeforeToolSelection(handler: BeforeToolSelectionHookHandler, options?: {
        registryId?: string;
        requestTimeoutMs?: number;
    }): this;
    onBeforeToolCall(handler: BeforeToolCallHookHandler, options?: {
        registryId?: string;
        requestTimeoutMs?: number;
    }): this;
    onBeforeKnowledgeRequest(handler: BeforeKnowledgeRequestHookHandler, options?: {
        registryId?: string;
        requestTimeoutMs?: number;
    }): this;
    onAfterKnowledgeRetrieval(handler: AfterKnowledgeRetrievalHookHandler, options?: {
        registryId?: string;
        requestTimeoutMs?: number;
    }): this;
    onBeforeMemoryRead(handler: BeforeMemoryReadHookHandler, options?: {
        registryId?: string;
        requestTimeoutMs?: number;
    }): this;
    onBeforeMemoryWrite(handler: BeforeMemoryWriteHookHandler, options?: {
        registryId?: string;
        requestTimeoutMs?: number;
    }): this;
    onBeforeMemoryOperation(handler: BeforeMemoryOperationHookHandler, options?: {
        registryId?: string;
        requestTimeoutMs?: number;
    }): this;
    registerHook(hook: HarnessHookId, handler: GenericHookHandler, options?: {
        registryId?: string;
        requestTimeoutMs?: number;
    }): this;
    private allocateHookRegistryId;
    onApproval(handler: ApprovalHandler, capabilities?: Partial<ApprovalCapabilities>): this;
    private defaultArgs;
    private ensureInitialized;
    private flushRegistrations;
    private enqueueRegistrationFlush;
    private flushRegistration;
    private request;
    private readStdout;
    private handleLine;
    private recordEvent;
    private dispatchHostService;
    private writeFrame;
    private writeError;
    private rejectAll;
    private failTransport;
}
declare const Harness: typeof HarnessClient;

type JsonPrimitive = string | number | boolean | null;
type JsonValue = JsonPrimitive | {
    [key: string]: JsonValue;
} | JsonValue[];
type DependencyReference = string | {
    name: string;
    version?: string;
};
type ToolMeta = {
    name: string;
    version: string;
    description?: string;
    inputs?: JsonValue;
    outputs?: JsonValue;
    runtime?: Runtime;
    environment?: Environment;
};
type AgentMeta = {
    kind: 'agent';
    name: string;
    version: string;
    description?: string;
    tools?: DependencyReference[];
    examples?: JsonValue[];
    skills?: DependencyReference[];
    knowledge?: DependencyReference[];
    memory?: DependencyReference[];
    profiles?: DependencyReference[];
    loop?: DependencyReference;
    bindings?: AgentBindings;
};
type SkillCompatibility = {
    model_families?: string[];
    runtimes?: string[];
    environments?: string[];
    export_targets?: string[];
};
type SkillMetadata = {
    entrypoint: string;
    references?: string[];
    scripts?: string[];
    compatibility?: SkillCompatibility;
};
type SkillMeta = {
    kind: 'skill';
    name: string;
    version: string;
    description?: string;
    tools?: DependencyReference[];
    skill: SkillMetadata;
};
type KnowledgeMode = 'context' | 'vector';
type KnowledgeDocument = {
    path: string;
    content_type?: string;
    role?: string;
    description?: string;
    bytes?: number;
    sha256?: string;
};
type KnowledgeContext = {
    document_count?: number;
    total_bytes?: number;
    content_hash?: string;
};
type KnowledgeCorpus = {
    chunks_path?: string;
    sources_path?: string;
    chunk_count?: number;
    source_count?: number;
    content_hash?: string;
};
type KnowledgeEmbedding = {
    id?: string;
    provider?: string;
    model?: string;
    dimensions?: number;
    metric?: string;
    normalized?: boolean;
    vectors_path?: string;
    vector_count?: number;
    vectors_hash?: string;
};
type KnowledgeIndex = {
    id?: string;
    type?: string;
    path?: string;
    embedding_id?: string;
    generated_by?: string;
};
type KnowledgeRetrieval = {
    strategy?: string;
    default_top_k?: number;
    default_score_threshold?: number;
    return_citations?: boolean;
};
type KnowledgeBuilder = {
    name?: string;
    version?: string;
};
type KnowledgeProvenance = {
    sources_manifest_path?: string;
    generated_at?: string;
    builder?: KnowledgeBuilder;
};
type KnowledgeMetadata = {
    mode: KnowledgeMode;
    content_type?: string;
    language?: string;
    documents?: KnowledgeDocument[];
    context?: KnowledgeContext;
    corpus?: KnowledgeCorpus;
    embedding?: KnowledgeEmbedding;
    indexes?: KnowledgeIndex[];
    retrieval?: KnowledgeRetrieval;
    provenance?: KnowledgeProvenance;
};
type KnowledgeMeta = {
    kind: 'knowledge';
    name: string;
    version: string;
    description?: string;
    knowledge: KnowledgeMetadata;
};
type MemoryScope = {
    description?: string;
};
type MemoryRecordType = {
    description?: string;
    schema: string;
    version: string;
};
type MemoryRetrieval = {
    modes: string[];
};
type MemoryCapacity = {
    max_records?: number;
};
type MemoryRetention = {
    ttl?: string;
    on_expire?: string;
};
type MemoryConstraints = {
    append_only?: boolean;
};
type MemorySpace = {
    description?: string;
    model: string;
    scope: string[];
    record_types: string[];
    retrieval: MemoryRetrieval;
    capacity?: MemoryCapacity;
    retention?: MemoryRetention;
    constraints?: MemoryConstraints;
};
type MemoryOperationRef = {
    space: string;
    record_type: string;
};
type MemoryOperationTarget = {
    space: string;
    record_type: string;
};
type MemoryOperationTrigger = {
    type: string;
    space?: string;
    threshold?: number;
    every?: string;
};
type MemoryOperation = {
    type: string;
    description?: string;
    inputs?: MemoryOperationRef[];
    output?: MemoryOperationRef;
    output_mode?: string;
    targets?: MemoryOperationTarget[];
    trigger?: MemoryOperationTrigger;
    source_handling?: string;
    preserve_provenance?: boolean;
    cascade_derived_records?: boolean;
};
type MemoryMetadata = {
    scopes: Record<string, MemoryScope>;
    record_types: Record<string, MemoryRecordType>;
    spaces: Record<string, MemorySpace>;
    operations?: Record<string, MemoryOperation>;
};
type MemoryMeta = {
    kind: 'memory';
    name: string;
    version: string;
    description?: string;
    memory: MemoryMetadata;
};
type ProfileIdentity = {
    role: string;
    description?: string;
    expertise?: string[];
};
type ProfileAudience = {
    description?: string;
    assumed_knowledge?: string;
    adaptation?: string[];
};
type ProfileVocabulary = {
    prefer?: string[];
    avoid?: string[];
};
type ProfileCommunication = {
    tone: string[];
    verbosity: 'concise' | 'balanced' | 'detailed';
    guidelines?: string[];
    formatting?: string[];
    vocabulary?: ProfileVocabulary;
};
type ProfileConstraint = {
    id: string;
    strength: 'required' | 'preferred';
    instruction: string;
};
type ProfileCapabilityHints = {
    tool_use?: boolean;
    structured_output?: boolean;
    multimodal_input?: boolean;
};
type ProfileCompatibility = {
    minimum_context_tokens?: number;
    requires?: ProfileCapabilityHints;
    recommends?: ProfileCapabilityHints;
};
type ProfileMetadata = {
    identity: ProfileIdentity;
    objectives: string[];
    principles?: string[];
    audience?: ProfileAudience;
    communication: ProfileCommunication;
    boundaries?: string[];
    constraints?: ProfileConstraint[];
    compatibility?: ProfileCompatibility;
};
type ProfileMeta = {
    kind: 'profile';
    name: string;
    version: string;
    description?: string;
    profile: ProfileMetadata;
};
type LoopPhaseAccessMemory = {
    read?: boolean;
    write?: boolean;
};
type LoopPhaseAccess = {
    tools?: boolean;
    knowledge?: boolean;
    memory?: LoopPhaseAccessMemory;
};
type LoopOutcome = {
    id: string;
    description: string;
};
type LoopPhase = {
    id: string;
    objective: string;
    access?: LoopPhaseAccess;
    outcomes?: LoopOutcome[];
};
type LoopTransition = {
    from: string;
    on: string;
    to: string;
};
type LoopLimits = {
    max_steps?: number;
};
type LoopCheckpoint = {
    id: string;
    type: 'approval';
    before_phase: string;
    on_reject: string;
};
type LoopToolFailurePolicy = {
    action: 'retry';
    max_retries: number;
    on_exhausted: 'fail_phase' | 'abort' | 'handoff';
} | {
    action: 'fail_phase' | 'abort' | 'handoff';
};
type LoopPhaseFailurePolicy = {
    action: 'abort' | 'handoff';
};
type LoopErrorPolicy = {
    tool_failure?: LoopToolFailurePolicy;
    phase_failure?: LoopPhaseFailurePolicy;
};
type LoopMetadata = {
    archetype?: string;
    entry_phase: string;
    limits?: LoopLimits;
    phases: LoopPhase[];
    transitions: LoopTransition[];
    checkpoints?: LoopCheckpoint[];
    error_policy?: LoopErrorPolicy;
};
type LoopMeta = {
    kind: 'loop';
    name: string;
    version: string;
    description?: string;
    loop: LoopMetadata;
};
type AgentMemoryBinding = {
    package: string;
    spaces?: string[];
    operations?: string[];
};
type AgentBindingScope = {
    tools?: string[];
    skills?: string[];
    knowledge?: string[];
    memory?: AgentMemoryBinding[];
    profiles?: string[];
};
type AgentMcpBinding = {
    id: string;
    tools: string[];
};
type AgentConsumerContext = {
    file: string;
};
type AgentBindings = {
    global?: AgentBindingScope;
    phases?: Record<string, AgentBindingScope>;
    mcp?: AgentMcpBinding[];
    consumer_context?: AgentConsumerContext;
};
type MemoryBuildSourceSchemaEntry = {
    path: string;
    sha256: string;
};
type MemoryBuildMetadata = {
    type: string;
    format_version: number;
    built_at?: string;
    agentpm_version?: string;
    manifest_path: string;
    source_manifest_hash: string;
    source_schemas?: MemoryBuildSourceSchemaEntry[];
    source_schemas_hash: string;
    source_contract_inputs_hash: string;
    contracts_index_hash: string;
    contracts_hash: string;
    contract_count: number;
};
type MemoryContractIndexEntry = {
    space: string;
    record_type: string;
    schema_version: string;
    model: string;
    source_schema: string;
    path: string;
    sha256: string;
};
type MemoryContractIndex = {
    type: string;
    format_version: number;
    contracts: MemoryContractIndexEntry[];
};
type MemoryContractSchema = Record<string, unknown>;
type Runtime = {
    type: string;
    version: string;
};
type EnvVar = {
    required: boolean;
    description: string;
    default?: string;
};
type Environment = {
    vars?: Record<string, EnvVar>;
};
type AgentManifest = AgentMeta;
type SkillManifest = SkillMeta;
type KnowledgeManifest = KnowledgeMeta;
type MemoryManifest = MemoryMeta;
type ProfileManifest = ProfileMeta;
type LoopManifest = LoopMeta;
type LoadOptions = {
    withMeta?: boolean;
    timeoutMs?: number;
    toolDirOverride?: string;
    env?: Record<string, string>;
};
type LoadAgentOptions = {
    agentDirOverride?: string;
    skillDirOverride?: string;
    toolDirOverride?: string;
    knowledgeDirOverride?: string;
    memoryDirOverride?: string;
    profileDirOverride?: string;
    loopDirOverride?: string;
    lockfileOverride?: string;
};
type LoadSkillOptions = {
    skillDirOverride?: string;
    toolDirOverride?: string;
    lockfileOverride?: string;
};
type LoadKnowledgeOptions = {
    knowledgeDirOverride?: string;
};
type LoadMemoryOptions = {
    memoryDirOverride?: string;
};
type LoadProfileOptions = {
    profileDirOverride?: string;
};
type LoadLoopOptions = {
    loopDirOverride?: string;
};
type ResolvedAgentToolRef = {
    packageKey: string;
    kind: 'tool';
    name: string;
    version: string;
    integrity: string;
    root: string | null;
    manifestPath: string | null;
};
type ResolvedAgentSkillRef = {
    packageKey: string;
    kind: 'skill';
    name: string;
    version: string;
    integrity: string;
    root: string | null;
    manifestPath: string | null;
};
type ResolvedAgentKnowledgeRef = {
    packageKey: string;
    kind: 'knowledge';
    name: string;
    version: string;
    integrity: string;
    mode: KnowledgeMode | null;
    root: string | null;
    manifestPath: string | null;
};
type ResolvedAgentMemoryRef = {
    packageKey: string;
    kind: 'memory';
    name: string;
    version: string;
    integrity: string;
    root: string | null;
    manifestPath: string | null;
};
type ResolvedAgentProfileRef = {
    packageKey: string;
    kind: 'profile';
    name: string;
    version: string;
    integrity: string;
    root: string | null;
    manifestPath: string | null;
};
type ResolvedAgentLoopRef = {
    packageKey: string;
    kind: 'loop';
    name: string;
    version: string;
    integrity: string;
    root: string | null;
    manifestPath: string | null;
};
type ReservedReferences = {
    knowledge: DependencyReference[];
    memory: DependencyReference[];
    profiles: DependencyReference[];
};
type LoadedAgent = {
    root: string;
    manifestPath: string;
    manifest: AgentManifest;
    resolvedTools: ResolvedAgentToolRef[];
    resolvedSkills: ResolvedAgentSkillRef[];
    resolvedKnowledge: ResolvedAgentKnowledgeRef[];
    resolvedMemory: ResolvedAgentMemoryRef[];
    resolvedProfiles: ResolvedAgentProfileRef[];
    resolvedLoop: ResolvedAgentLoopRef | null;
    reserved: ReservedReferences;
};
type LoadedSkill = {
    kind: 'skill';
    name: string;
    version: string;
    description?: string;
    root: string;
    manifestPath: string;
    manifest: SkillManifest;
    skill: SkillMetadata;
    entrypointPath: string;
    entrypointContent: string;
    references: string[];
    scripts: string[];
    resolvedTools: ResolvedAgentToolRef[];
};
type LoadedKnowledge = {
    kind: 'knowledge';
    name: string;
    version: string;
    description?: string;
    root: string;
    manifestPath: string;
    manifest: KnowledgeManifest;
    knowledge: KnowledgeMetadata;
    documentPaths: string[];
    chunksPath: string | null;
    sourcesPath: string | null;
    vectorsPath: string | null;
    indexPaths: string[];
    provenancePath: string | null;
};
type LoadedMemoryContractRef = {
    space: string;
    recordType: string;
    schemaVersion: string;
    model: string;
    sourceSchemaPath: string;
    path: string;
    sha256: string;
};
type LoadedMemory = {
    kind: 'memory';
    name: string;
    version: string;
    description?: string;
    root: string;
    manifestPath: string;
    manifest: MemoryManifest;
    memory: MemoryMetadata;
    buildPath: string;
    build: MemoryBuildMetadata;
    contractIndexPath: string;
    contractIndex: MemoryContractIndex;
    sourceSchemaPaths: string[];
    contracts: LoadedMemoryContractRef[];
};
type LoadedProfile = {
    kind: 'profile';
    name: string;
    version: string;
    description?: string;
    root: string;
    manifestPath: string;
    manifest: ProfileManifest;
    profile: ProfileMetadata;
};
type LoadedLoop = {
    kind: 'loop';
    name: string;
    version: string;
    description?: string;
    root: string;
    manifestPath: string;
    manifest: LoopManifest;
    loop: LoopMetadata;
};
declare function isInterpreterMatch(runtime: string, command: string): boolean;
declare function load(spec: string, options?: Omit<LoadOptions, 'withMeta'> & {
    withMeta?: false;
}): Promise<(input: JsonValue) => Promise<JsonValue>>;
declare function load(spec: string, options: Omit<LoadOptions, 'withMeta'> & {
    withMeta: true;
}): Promise<{
    func: (input: JsonValue) => Promise<JsonValue>;
    meta: ToolMeta;
}>;
declare function loadAgent(spec: string, options?: LoadAgentOptions): Promise<LoadedAgent>;
declare function loadSkill(spec: string, options?: LoadSkillOptions): Promise<LoadedSkill>;
declare function loadKnowledge(spec: string, options?: LoadKnowledgeOptions): Promise<LoadedKnowledge>;
declare function loadMemory(spec: string, options?: LoadMemoryOptions): Promise<LoadedMemory>;
declare function loadProfile(spec: string, options?: LoadProfileOptions): Promise<LoadedProfile>;
declare function loadLoop(spec: string, options?: LoadLoopOptions): Promise<LoadedLoop>;
declare function loadMemoryContract(memoryPackage: LoadedMemory, selector: {
    space: string;
    recordType: string;
}): MemoryContractSchema;

export { type AfterKnowledgeRetrievalDecision, type AfterKnowledgeRetrievalHookHandler, type AfterKnowledgeRetrievalInput, type AfterKnowledgeRetrievalPatch, type AfterKnowledgeRetrievalResultPatch, type AgentBindingScope, type AgentBindings, type AgentConsumerContext, type AgentMcpBinding, type AgentMemoryBinding, type AgentMeta, type AgentpmServiceEnvelope, type AgentpmServiceError, type AgentpmServiceFrameKind, type ApprovalCapabilities, type ApprovalHandler, type BeforeKnowledgeRequestDecision, type BeforeKnowledgeRequestHookHandler, type BeforeKnowledgeRequestInput, type BeforeKnowledgeRequestPatch, type BeforeMemoryOperationDecision, type BeforeMemoryOperationHookHandler, type BeforeMemoryOperationInput, type BeforeMemoryOperationPatch, type BeforeMemoryOperationSource, type BeforeMemoryOperationSourceSummary, type BeforeMemoryOperationSummary, type BeforeMemoryReadDecision, type BeforeMemoryReadHookHandler, type BeforeMemoryReadInput, type BeforeMemoryReadPatch, type BeforeMemoryWriteDecision, type BeforeMemoryWriteHookHandler, type BeforeMemoryWriteInput, type BeforeMemoryWritePatch, type BeforeModelRequestContextSection, type BeforeModelRequestDecision, type BeforeModelRequestHookHandler, type BeforeModelRequestInput, type BeforeModelRequestModel, type BeforeModelRequestPatch, type BeforeModelRequestPhase, type BeforeModelRequestSection, type BeforeToolCallDecision, type BeforeToolCallHookHandler, type BeforeToolCallInput, type BeforeToolCallPatch, type BeforeToolSelectionCandidate, type BeforeToolSelectionDecision, type BeforeToolSelectionHookHandler, type BeforeToolSelectionInput, type BeforeToolSelectionPatch, type DependencyReference, type EmbeddingProviderCapabilities, type EmbeddingProviderHandler, type EmbeddingProviderRequest, type EmbeddingProviderResult, type EmbeddingSpaceCapability, type GenericHookDecision, type GenericHookHandler, Harness, HarnessClient, type HarnessClientOptions, type HarnessEvent, type HarnessFrameKind, type HarnessHookId, type HarnessJsonPrimitive, type HarnessJsonValue, type HarnessMachineError, type HarnessMachineFrame, type HarnessPreflightReport, type HarnessPreflightResult, HarnessProtocolError, type HarnessRunResult, type HarnessServiceRole, type HarnessSessionInfo, type HarnessSupportedStandard, type HookCapabilities, type HookContinueDecision, type HookDecision, type HookHandler, type HookPhaseSnapshot, type HookRejectDecision, type HostProviderCapabilities, type HostServiceHandler, type HostServiceRegistration, type HostServiceRegistrationResult, type HostServiceRequest, type JsonPrimitive, type JsonValue, type KnowledgeBuilder, type KnowledgeCitation, type KnowledgeContext, type KnowledgeCorpus, type KnowledgeDocument, type KnowledgeEmbedding, type KnowledgeIndex, type KnowledgeMeta, type KnowledgeMetadata, type KnowledgeMode, type KnowledgePackageRealization, type KnowledgeProvenance, type KnowledgeProviderCapabilities, type KnowledgeRequestMode, type KnowledgeRetrieval, type KnowledgeRetrievalResult, type KnowledgeRuntimeFailure, type KnowledgeRuntimeHandler, type KnowledgeRuntimeProcessOptions, type KnowledgeRuntimeRequest, type KnowledgeRuntimeResult, type LoadAgentOptions, type LoadKnowledgeOptions, type LoadLoopOptions, type LoadMemoryOptions, type LoadOptions, type LoadProfileOptions, type LoadSkillOptions, type LoadedAgent, type LoadedKnowledge, type LoadedLoop, type LoadedMemory, type LoadedMemoryContractRef, type LoadedProfile, type LoadedSkill, type LoopCheckpoint, type LoopErrorPolicy, type LoopLimits, type LoopMeta, type LoopMetadata, type LoopOutcome, type LoopPhase, type LoopPhaseAccess, type LoopPhaseAccessMemory, type LoopPhaseFailurePolicy, type LoopToolFailurePolicy, type LoopTransition, type MemoryBuildMetadata, type MemoryBuildSourceSchemaEntry, type MemoryCapacity, type MemoryConstraints, type MemoryContractIndex, type MemoryContractIndexEntry, type MemoryContractSchema, type MemoryMeta, type MemoryMetadata, type MemoryOperation, type MemoryOperationRef, type MemoryOperationTarget, type MemoryOperationTrigger, type MemoryPackageRealization, type MemoryProviderCapabilities, type MemoryRecordType, type MemoryRetention, type MemoryRetrieval, type MemoryRuntimeHandler, type MemoryRuntimeMethod, type MemoryScope, type MemorySpace, type ModelProviderCapabilities, type ModelProviderCapabilityOverrides, type ModelProviderHandler, type ProfileAudience, type ProfileCapabilityHints, type ProfileCommunication, type ProfileCompatibility, type ProfileConstraint, type ProfileIdentity, type ProfileMeta, type ProfileMetadata, type ProfileVocabulary, type ReservedReferences, type ResolvedAgentKnowledgeRef, type ResolvedAgentLoopRef, type ResolvedAgentMemoryRef, type ResolvedAgentProfileRef, type ResolvedAgentSkillRef, type ResolvedAgentToolRef, type SkillCompatibility, type SkillMeta, type SkillMetadata, type ToolMeta, isInterpreterMatch, load, loadAgent, loadKnowledge, loadLoop, loadMemory, loadMemoryContract, loadProfile, loadSkill, serveKnowledgeRuntimeProcess, serveMemoryRuntimeProcess };
