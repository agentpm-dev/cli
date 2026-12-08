use super::*;
use clap::CommandFactory;

#[test]
fn get_started_examples_use_the_current_parser_and_intended_commands() {
    let commands: Vec<_> = GET_STARTED
        .lines()
        .filter(|line| line.starts_with("  agentpm "))
        .map(|line| {
            Cli::try_parse_from(line.split_whitespace())
                .unwrap()
                .command
        })
        .collect();
    assert!(matches!(
        commands.as_slice(),
        [
            commands::Commands::Init(_),
            commands::Commands::Lint(_),
            commands::Commands::Init(_),
            commands::Commands::Init(_),
            commands::Commands::New(_),
            commands::Commands::Install(_),
            commands::Commands::Harness(_),
            commands::Commands::Run(_)
        ]
    ));
}

#[test]
fn help_metadata_keeps_clap_configuration_valid() {
    Cli::command().debug_assert();
}
