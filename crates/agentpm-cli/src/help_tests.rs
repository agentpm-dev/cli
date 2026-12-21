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

// Test-only evidence export; never adds an option to the product CLI. The full
// checked snapshot/Registry CI gate follows owner acceptance of the pilot pattern.
#[test]
fn reference_pilot_parser_and_recursive_help_capture() {
    use serde_json::json;

    fn capture(command: &clap::Command, path: &[String], rows: &mut Vec<serde_json::Value>) {
        let mut help = command.clone().bin_name(path.join(" "));
        let arguments: Vec<_> = command
            .get_arguments()
            .map(|arg| {
                json!({
                    "id": arg.get_id().as_str(),
                    "long": arg.get_long(),
                    "short": arg.get_short(),
                    "aliases": arg.get_all_aliases().unwrap_or_default(),
                    "hidden": arg.is_hide_set(),
                    "global": arg.is_global_set(),
                    "required": arg.is_required_set(),
                    "index": arg.get_index(),
                    "action": format!("{:?}", arg.get_action()),
                    "arity": arg.get_num_args().map(|range| format!("{range:?}")),
                    "value_names": arg.get_value_names().map(|names| names.iter().map(|name| name.as_str()).collect::<Vec<_>>()),
                    "default_values": arg.get_default_values().iter().map(|value| value.to_string_lossy()).collect::<Vec<_>>(),
                    "environment": arg.get_env().map(|name| name.to_string_lossy()),
                    "possible_values": arg.get_value_parser().possible_values().map(|values| values.map(|value| value.get_name().to_owned()).collect::<Vec<_>>()),
                    "conflicts": command.get_arg_conflicts_with(arg).iter().map(|other| other.get_id().as_str()).collect::<Vec<_>>(),
                })
            })
            .collect();
        rows.push(json!({
            "path": path,
            "hidden": command.is_hide_set(),
            "aliases": command.get_all_aliases().collect::<Vec<_>>(),
            "arguments": arguments,
            "help": help.render_long_help().to_string(),
        }));
        for child in command.get_subcommands() {
            let mut path = path.to_vec();
            path.push(child.get_name().to_owned());
            capture(child, &path, rows);
        }
    }

    for args in [
        vec!["agentpm", "whoami", "--token", "fixture-only"],
        vec!["agentpm", "knowledge", "build", "--manifest", "agent.json"],
        vec!["agentpm", "knowledge", "inspect", ".", "--json"],
        vec![
            "agentpm",
            "knowledge",
            "query",
            ".",
            "--vector-json",
            "query.json",
            "--top-k",
            "3",
            "--include-text",
        ],
        vec![
            "agentpm",
            "package",
            "--strict",
            "--machine",
            "--output",
            "target/agentpm/build",
        ],
    ] {
        Cli::try_parse_from(args).unwrap();
    }
    for args in [
        vec!["agentpm", "knowledge", "inspect"],
        vec!["agentpm", "knowledge", "query", ".", "--top-k", "invalid"],
        vec!["agentpm", "whoami", "--json"],
        vec!["agentpm", "package", "--legacy"],
    ] {
        assert_eq!(Cli::try_parse_from(args).err().unwrap().exit_code(), 2);
    }

    let mut command = Cli::command();
    command.build();
    let mut rows = Vec::new();
    capture(&command, &["agentpm".to_owned()], &mut rows);
    if let Some(directory) = std::env::var_os("AGENTPM_REFERENCE_CAPTURE_DIR") {
        let directory = std::path::PathBuf::from(directory);
        std::fs::create_dir_all(&directory).unwrap();
        let output = json!({"cli_version": env!("CARGO_PKG_VERSION"), "debug_build": cfg!(debug_assertions), "commands": rows});
        std::fs::write(
            directory.join("parser-and-help.json"),
            serde_json::to_vec_pretty(&output).unwrap(),
        )
        .unwrap();
    }
}

fn reference_contract_from(mut command: clap::Command) -> serde_json::Value {
    use serde_json::json;
    use sha2::{Digest, Sha256};

    fn value_type(arg: &clap::Arg) -> &'static str {
        use std::any::TypeId;
        let id = arg.get_value_parser().type_id();
        for (kind, name) in [
            (TypeId::of::<String>(), "string"),
            (TypeId::of::<std::path::PathBuf>(), "path"),
            (TypeId::of::<bool>(), "boolean"),
            (TypeId::of::<usize>(), "usize"),
            (TypeId::of::<u64>(), "u64"),
            (TypeId::of::<u16>(), "u16"),
            (TypeId::of::<f64>(), "f64"),
        ] {
            if id == kind {
                return name;
            }
        }
        if arg.get_value_parser().possible_values().is_some() {
            "enum"
        } else {
            "custom"
        }
    }

    fn walk(command: &clap::Command, path: Vec<String>, rows: &mut Vec<serde_json::Value>) {
        if command.is_hide_set() || path.iter().skip(1).any(|part| part == "help") {
            return;
        }
        let arguments: Vec<_> = command.get_arguments().map(|arg| {
            let defaults: Vec<_> = if arg.get_id() == "base_url" {
                vec!["<build-default-registry>".to_owned()]
            } else {
                arg.get_default_values().iter().map(|value| value.to_string_lossy().into_owned()).collect()
            };
            json!({
                "id": arg.get_id().as_str(), "long": arg.get_long(), "short": arg.get_short(),
                "aliases": arg.get_all_aliases().unwrap_or_default(),
                "visible_aliases": arg.get_visible_aliases().unwrap_or_default(),
                "short_aliases": arg.get_short_and_visible_aliases().unwrap_or_default(),
                "hidden": arg.is_hide_set(), "global": arg.is_global_set(),
                "required": arg.is_required_set(), "index": arg.get_index(),
                "action": format!("{:?}",arg.get_action()),
                "arity": arg.get_num_args().map(|range| format!("{range:?}")),
                "value_names": arg.get_value_names().map(|names| names.iter().map(|name| name.as_str()).collect::<Vec<_>>()).unwrap_or_default(),
                "default_values": defaults, "environment": arg.get_env().map(|name| name.to_string_lossy()),
                "possible_values": arg.get_value_parser().possible_values().map(|values| values.map(|value| value.get_name().to_owned()).collect::<Vec<_>>()),
                "conflicts": command.get_arg_conflicts_with(arg).iter().map(|other| other.get_id().as_str()).collect::<Vec<_>>(),
                "value_type": value_type(arg),
                    "help": arg.get_help().map(|text| text.to_string()),
            })
        }).collect();
        rows.push(json!({"path":path,"aliases":command.get_all_aliases().collect::<Vec<_>>(),"arguments":arguments}));
        for child in command.get_subcommands() {
            let mut child_path = path.clone();
            child_path.push(child.get_name().to_owned());
            walk(child, child_path, rows);
        }
    }
    command.build();
    let mut commands = Vec::new();
    walk(&command, vec!["agentpm".to_owned()], &mut commands);
    let root = std::path::Path::new(env!("CARGO_MANIFEST_DIR"));
    let mut sources = serde_json::Map::new();
    // Fingerprint the actual parser owners too: Clap does not expose getters for
    // every conditional default/requirement. Such source changes require review.
    let mut paths = vec![root.join("src/main.rs")];
    for entry in std::fs::read_dir(root.join("src/commands")).unwrap() {
        let path = entry.unwrap().path();
        if path.extension().is_some_and(|ext| ext == "rs") {
            paths.push(path);
        }
    }
    paths.sort();
    for path in paths {
        let name = path
            .strip_prefix(root)
            .unwrap()
            .to_string_lossy()
            .replace('\\', "/");
        let bytes = std::fs::read(&path).unwrap();
        let normalized = String::from_utf8(bytes).unwrap().replace("\r\n", "\n");
        sources.insert(
            name,
            json!(format!("{:x}", Sha256::digest(normalized.as_bytes()))),
        );
    }
    json!({"schema_version":1,"cli_version":env!("CARGO_PKG_VERSION"),"policy":{"globals":"index only; base-url build default normalized", "builtins":"help/version options at index; generated help subcommands omitted", "hidden":"recorded here, excluded from public option tables; compatibility prose separate"},"sources":sources,"commands":commands})
}

fn reference_contract() -> serde_json::Value {
    reference_contract_from(Cli::command())
}

fn compare_reference_contract(
    actual: &serde_json::Value,
    expected: &serde_json::Value,
) -> Result<(), String> {
    if actual == expected {
        return Ok(());
    }
    let changed: Vec<_> = actual["commands"]
        .as_array()
        .unwrap()
        .iter()
        .filter(|row| {
            expected["commands"]
                .as_array()
                .unwrap()
                .iter()
                .find(|old| old["path"] == row["path"])
                != Some(*row)
        })
        .map(|row| row["path"].clone())
        .collect();
    Err(format!(
        "CLI Reference contract drift. Changed/new paths: {changed:?}. Compare tests/fixtures/cli-reference.json, including removed paths and parser-owner source hashes. Regenerate with AGENTPM_UPDATE_CLI_REFERENCE=1 cargo test -p agentpm-cli --bin agentpm public_cli_reference_contract_matches_checked_snapshot; then sync the pinned Registry contract, provenance and authored reference tables."
    ))
}

#[test]
fn reference_drift_comparison_rejects_parser_and_snapshot_changes() {
    let baseline = reference_contract();
    let renamed = Cli::command().mut_subcommand("whoami", |cmd| {
        cmd.mut_arg("token", |arg| arg.long("credential"))
    });
    let extra = Cli::command().mut_subcommand("whoami", |cmd| {
        cmd.arg(clap::Arg::new("unexpected").long("unexpected"))
    });
    let nested = Cli::command().mut_subcommand("knowledge", |cmd| {
        cmd.mut_subcommand("query", |child| child.name("search"))
    });
    for command in [renamed, extra, nested] {
        let error =
            compare_reference_contract(&reference_contract_from(command), &baseline).unwrap_err();
        assert!(error.contains("CLI Reference contract drift") && error.contains("sync"));
    }
    let mut missing = baseline.clone();
    missing["commands"]
        .as_array_mut()
        .unwrap()
        .retain(|row| row["path"] != serde_json::json!(["agentpm", "whoami"]));
    assert!(compare_reference_contract(&baseline, &missing).is_err());
    let mut stale = baseline.clone();
    stale["sources"]["src/main.rs"] = serde_json::json!("stale");
    assert!(
        compare_reference_contract(&baseline, &stale)
            .unwrap_err()
            .contains("source hashes")
    );
    assert!(compare_reference_contract(&baseline, &baseline).is_ok());
}

#[test]
fn public_cli_reference_contract_matches_checked_snapshot() {
    let actual = reference_contract();
    let path = std::env::var_os("AGENTPM_CLI_REFERENCE_SNAPSHOT")
        .map(std::path::PathBuf::from)
        .unwrap_or_else(|| {
            std::path::Path::new(env!("CARGO_MANIFEST_DIR"))
                .join("tests/fixtures/cli-reference.json")
        });
    if std::env::var("AGENTPM_UPDATE_CLI_REFERENCE").as_deref() == Ok("1") {
        std::fs::write(
            &path,
            format!("{}\n", serde_json::to_string_pretty(&actual).unwrap()),
        )
        .unwrap();
        return;
    }
    let expected: serde_json::Value =
        serde_json::from_slice(&std::fs::read(&path).expect(
            "Generate tests/fixtures/cli-reference.json with AGENTPM_UPDATE_CLI_REFERENCE=1",
        ))
        .unwrap();
    compare_reference_contract(&actual, &expected).unwrap();
}

#[test]
fn reference_examples_parse_with_the_actual_cli() {
    let path = std::env::var_os("AGENTPM_DOCS_ARGV_FIXTURE")
        .map(std::path::PathBuf::from)
        .unwrap_or_else(|| {
            std::path::Path::new(env!("CARGO_MANIFEST_DIR"))
                .join("tests/fixtures/cli-reference-examples.json")
        });
    let examples: Vec<Vec<String>> = serde_json::from_slice(&std::fs::read(path).unwrap()).unwrap();
    assert!(!examples.is_empty());
    for argv in examples {
        match Cli::try_parse_from(&argv) {
            Ok(_) => {}
            Err(error)
                if matches!(
                    error.kind(),
                    clap::error::ErrorKind::DisplayHelp | clap::error::ErrorKind::DisplayVersion
                ) => {}
            Err(error) => {
                panic!("Documented CLI example {argv:?} failed parser validation: {error}")
            }
        }
    }
}
