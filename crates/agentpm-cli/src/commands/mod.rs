use crate::prelude::*;
pub mod export;
pub mod harness;
pub mod init;
pub mod install;
pub mod keys;
pub mod knowledge;
pub mod lint;
pub mod login;
pub mod memory;
pub mod namespace;
pub mod new;
pub mod package;
pub mod publish;
pub mod run;
pub mod serve;
pub mod whoami;

#[derive(Subcommand, Debug)]
pub enum Commands {
    /// Show current identity
    Whoami(whoami::WhoAmIArgs),

    /// Log in and cache credentials
    Login(login::LoginArgs),

    /// Create an Agent Package definition (or an explicit Component/Template)
    #[command(
        long_about = "Create agent.json for an Agent Package by default. Use --kind tool, skill, knowledge, memory, profile or loop for a Component, or --kind template for a project Template.\n\nThe default Agent Package is valid without a Loop. Before using Harness, add a compatible Loop dependency, install dependencies and configure a model."
    )]
    Init(init::InitArgs),

    /// Validate package definitions against APDS
    #[command(
        long_about = "Validate agent.json against its declared Agent Package Definition Standard (APDS). The manifest's standard field selects the standard; --apds selects the validation scope. Standalone validation is the default; resolved and packaged scopes require their corresponding local inputs.\n\nDefinition conformance does not establish Runner compatibility or local execution readiness."
    )]
    Lint(lint::LintArgs),

    /// Build or inspect a Knowledge package
    Knowledge(knowledge::KnowledgeArgs),

    /// Build or inspect a Memory Blueprint
    Memory(memory::MemoryArgs),

    /// Publish a versioned package to the Registry
    #[command(
        long_about = "Validate, package and publish an Agent Package, Component or Template to the Registry. Publishing requires authentication and namespace authorization.\n\nA successful publication prints the Registry URL for inspecting and sharing the published version. --dry-run validates and prepares a local artifact without uploading, and may prepare missing or stale Python dependency resolution in agent.lock. Use agentpm package to produce an archive and portable CI descriptor for later publication with --build."
    )]
    Publish(publish::PublishArgs),

    /// Build a package archive and portable CI descriptor without publishing
    #[command(
        long_about = "Build an archive and package-build.json descriptor for an Agent Package, Component or Template without authenticating or publishing. Keep the archive and descriptor together for later publication with agentpm publish --build.\n\nPython dependencies require a prepared agent.lock. Unlike package, agentpm publish --dry-run can prepare missing or stale Python dependency resolution while validating and preparing a local artifact."
    )]
    Package(package::PackageArgs),

    /// Resolve dependencies, record agent.lock and install packages locally
    #[command(
        long_about = "Resolve a package or the dependencies in agent.json, record selected versions in agent.lock and install them locally. Use --frozen to replay the existing lock without changing it.\n\nInstallation does not establish execution readiness. SDKs load installed definitions and resolved references from this workspace; loading alone does not start a Run."
    )]
    Install(install::InstallArgs),

    /// Scaffold a workspace from a published or local Template
    #[command(
        long_about = "Create a project from a published Template or a local Template directory/agent.json, resolving and installing its declared workspace dependencies. Optional --var KEY=VALUE arguments customize generation.\n\nScaffolding does not execute authored entrypoints. Review the generated project and its suggested commands before running them."
    )]
    New(new::NewArgs),

    /// Execute an individual installed Tool with JSON input
    #[command(
        long_about = "Execute one installed Tool with JSON input from stdin, --input or --input-file. SDK Tool execution uses this same CLI execution surface.\n\nThis command does not run an Agent Package. Use agentpm harness for compatible Agent Packages."
    )]
    Run(run::RunArgs),

    /// Expose installed Tools through a local MCP server
    Serve(serve::ServeArgs),

    /// Run a compatible Agent Package with the built-in reference Runner
    #[command(
        long_about = "Preflight and run an installed Agent Package with AgentPM Harness, the built-in reference Runner. Requires a compatible Loop and configured provider/model; an APDS-valid definition alone is not sufficient.\n\nThe default surface is an interactive terminal UI. Use --headless with --input or --input-file for a one-shot Run, or --machine for the SDK protocol. --json emits the preflight report without starting a Run."
    )]
    Harness(harness::HarnessArgs),

    /// Generate a starter Skill scaffold from an installed or published Tool
    Export(export::ExportArgs),

    /// Manage local signing keys
    Keys(keys::KeysArgs),

    /// Manage namespace signers (server-side)
    Namespace(namespace::NamespaceArgs),
}
