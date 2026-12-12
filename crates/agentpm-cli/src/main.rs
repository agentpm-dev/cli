use anyhow::Result;
use clap::Parser;
use tracing_subscriber::{EnvFilter, fmt, prelude::*};

mod adapter;
mod assets;
mod auth;
mod commands;
mod config;
mod harness_config;
mod harness_engine;
mod harness_observability;
mod harness_plan;
mod harness_runtime;
mod io;
mod keys;
mod lint_output;
mod manifest;
mod prelude;
mod python_environment;
mod python_resolver;
mod runner;
mod runtime_version;
mod semver;
mod telemetry;
mod ui;
mod workspace;
/*
TODO:
Try: AGENTPM_BASE_URL=http://127.0.0.1:8080 (or whatever you’ll run locally), or

Add a hosts entry if you want a pretty domain:

127.0.0.1 api.agentpackagemanager.local
(on macOS: edit /etc/hosts, then sudo dscacheutil -flushcache; sudo killall -HUP mDNSResponder)
 */

const GET_STARTED: &str = "Get started (in a new workspace):
  agentpm init
  agentpm lint
  agentpm init --kind tool --out-dir my-tool
  agentpm init --kind template --out-dir my-template
  agentpm new ./my-template my-project

Registry examples (replace the placeholder identities with published packages):
  # Agent Package
  agentpm install @namespace/agent-name@1.0.0
  agentpm harness @namespace/agent-name@1.0.0

  # Tool (install this Tool first)
  agentpm run @namespace/tool-name@1.0.0 --input-file input.json

Harness requires an installed compatible Agent Package, a Loop and configured model.
Tool input.json must contain input for the installed Tool.
SDKs load installed definitions and agent.lock; loading alone does not start a Run.
Use agentpm <command> --help for command details.";

fn help_footer() -> String {
    format!("{GET_STARTED}\n\n{}", telemetry::DISCLOSURE)
}

#[derive(Parser)]
#[command(
    name = "agentpm",
    version,
    about = "AgentPM™ — Agent Package Manager\n\nAgent Package Management: create, validate, publish, install and reuse Agent Packages, Components and Templates.",
    after_help = help_footer()
)]
struct Cli {
    /// API base URL (env: AGENTPM_BASE_URL)
    #[arg(
        long,
        global = true,
        env = "AGENTPM_BASE_URL",
        default_value_t = default_base_url()
    )]
    base_url: String,

    #[command(subcommand)]
    command: commands::Commands,
}

#[cfg(test)]
mod help_tests;

fn default_base_url() -> String {
    if cfg!(debug_assertions) {
        "http://api.agentpackagemanager.local".into()
    } else {
        "https://api.agentpackagemanager.com".into()
    }
}

#[tokio::main]
async fn main() -> Result<()> {
    tracing_subscriber::registry()
        .with(EnvFilter::from_default_env())
        .with(fmt::layer().with_writer(std::io::stderr))
        .init();

    let cli = Cli::parse();
    let mode = match &cli.command {
        commands::Commands::Harness(args) => Some(if args.machine {
            telemetry::RuntimeMode::Machine
        } else if args.headless {
            telemetry::RuntimeMode::Headless
        } else {
            telemetry::RuntimeMode::Tui
        }),
        _ => None,
    };
    telemetry::initialize(&cli.base_url, mode);
    let registry_action = match &cli.command {
        commands::Commands::Install(args) => Some(format!(
            "install {}",
            args.spec.as_deref().unwrap_or("dependencies")
        )),
        commands::Commands::Export(args) => Some(format!("export Skill {}", args.skill)),
        commands::Commands::New(args) => {
            Some(format!("create a project from {}", args.template_ref))
        }
        commands::Commands::Whoami(_) => Some("check authentication".into()),
        commands::Commands::Publish(_) => Some("publish the package".into()),
        commands::Commands::Login(_) => Some("sign in".into()),
        commands::Commands::Namespace(_) => Some("manage namespace signers".into()),
        _ => None,
    };
    let result = match cli.command {
        commands::Commands::Whoami(args) => args.run(cli.base_url.clone()).await,
        commands::Commands::Login(args) => args.run(cli.base_url.clone()).await,
        commands::Commands::Init(args) => args.run(cli.base_url.clone()).await,
        commands::Commands::Lint(args) => args.run().await,
        commands::Commands::Knowledge(args) => args.run().await,
        commands::Commands::Memory(args) => args.run().await,
        commands::Commands::Publish(arg) => arg.run(cli.base_url.clone()).await,
        commands::Commands::Package(arg) => arg.run(cli.base_url.clone()).await,
        commands::Commands::Install(arg) => arg.run(cli.base_url.clone()).await,
        commands::Commands::New(arg) => arg.run(cli.base_url.clone()).await,
        commands::Commands::Run(arg) => arg.run(cli.base_url.clone()).await,
        commands::Commands::Serve(arg) => arg.run(cli.base_url.clone()).await,
        commands::Commands::Harness(arg) => arg.run(cli.base_url.clone()).await,
        commands::Commands::Export(arg) => arg.run(cli.base_url.clone()).await,
        commands::Commands::Keys(args) => args.run().await,
        commands::Commands::Namespace(args) => args.run(cli.base_url.clone()).await,
    };
    result.map_err(|error| match registry_action {
        Some(action) => ui::registry_error(error, &action, &cli.base_url),
        None => error,
    })
}
