//! Real noninteractive help snapshots and executable local Get Started examples.
use serde_json::Value;
use std::{fs, path::PathBuf, process::Command};

const COMMANDS: &[&str] = &[
    "", "init", "lint", "publish", "package", "install", "new", "run", "harness",
];

fn cli() -> Command {
    let mut command = Command::new(env!("CARGO_BIN_EXE_agentpm"));
    command
        .env("AGENTPM_TELEMETRY", "0")
        .env("AGENTPM_BASE_URL", "https://registry.example.invalid")
        .env_remove("AGENTPM_TOKEN")
        .env("NO_COLOR", "1")
        .env("TERM", "dumb")
        .env("COLUMNS", "100")
        .env("RUST_LOG", "");
    command
}

fn help(command: &str) -> String {
    let mut process = cli();
    if !command.is_empty() {
        process.arg(command);
    }
    let output = process.arg("--help").output().unwrap();
    assert_eq!(output.status.code(), Some(0), "{command}");
    assert!(output.stderr.is_empty(), "{command}: {:?}", output.stderr);
    assert!(!output.stdout.contains(&0x1b), "unexpected ANSI output");
    String::from_utf8(output.stdout)
        .unwrap()
        .replace("\r\n", "\n")
}

#[test]
fn top_level_and_lifecycle_help_match_noninteractive_snapshots() {
    for command in COMMANDS {
        let name = if command.is_empty() {
            "agentpm"
        } else {
            command
        };
        let path = PathBuf::from(env!("CARGO_MANIFEST_DIR"))
            .join("tests/fixtures/help")
            .join(format!("{name}.txt"));
        let expected = fs::read_to_string(path)
            .unwrap()
            .replace("\r\n", "\n")
            .replace(
                "<build-default-registry>",
                if cfg!(debug_assertions) {
                    "http://api.agentpackagemanager.local"
                } else {
                    "https://api.agentpackagemanager.com"
                },
            );
        assert_eq!(help(command), expected, "{name}");
    }
}

#[test]
fn help_entrypoints_exit_successfully_without_running_commands() {
    for command in COMMANDS {
        let mut short = cli();
        if !command.is_empty() {
            short.arg(command);
        }
        let output = short.arg("-h").output().unwrap();
        assert_eq!(output.status.code(), Some(0));
        assert!(output.stderr.is_empty());
        assert!(!output.stdout.contains(&0x1b));

        if !command.is_empty() {
            let output = cli().args(["help", command]).output().unwrap();
            assert_eq!(output.status.code(), Some(0));
            assert!(output.stderr.is_empty());
            assert_eq!(String::from_utf8(output.stdout).unwrap(), help(command));
        }
    }
}

struct Workspace(PathBuf);
impl Workspace {
    fn new() -> Self {
        let root = Self(std::env::temp_dir().join(format!(
            "agentpm-help-{}-{}",
            std::process::id(),
            std::time::SystemTime::now()
                .duration_since(std::time::UNIX_EPOCH)
                .unwrap()
                .as_nanos()
        )));
        fs::create_dir_all(&root.0).unwrap();
        root
    }
}
impl Drop for Workspace {
    fn drop(&mut self) {
        let _ = fs::remove_dir_all(&self.0);
    }
}

#[test]
fn displayed_local_examples_create_and_validate_real_scaffolds() {
    let root = Workspace::new();
    let text = help("");
    let examples: Vec<_> = text
        .split("Registry examples")
        .next()
        .unwrap()
        .lines()
        .filter(|line| line.starts_with("  agentpm "))
        .collect();
    assert_eq!(examples.len(), 5);
    for example in examples {
        let output = cli()
            .current_dir(&root.0)
            .args(example.split_whitespace().skip(1))
            .output()
            .unwrap();
        assert_eq!(
            output.status.code(),
            Some(0),
            "{example}\n{}\n{}",
            String::from_utf8_lossy(&output.stdout),
            String::from_utf8_lossy(&output.stderr)
        );
    }
    for (directory, kind) in [
        (".", "agent"),
        ("my-tool", "tool"),
        ("my-template", "template"),
        ("my-project", "agent"),
    ] {
        let directory = root.0.join(directory);
        let manifest: Value =
            serde_json::from_slice(&fs::read(directory.join("agent.json")).unwrap()).unwrap();
        assert_eq!(manifest["kind"], kind);
        let output = cli()
            .current_dir(directory)
            .args(["lint", "--strict"])
            .output()
            .unwrap();
        assert_eq!(output.status.code(), Some(0), "{:?}", output);
    }
}

#[test]
fn hidden_schema_options_keep_actionable_preflight_errors_without_writes() {
    let root = Workspace::new();
    for command in ["publish", "package"] {
        assert!(!help(command).contains("--schema"));
        let output = cli()
            .current_dir(&root.0)
            .args([command, "--schema", "custom.json"])
            .output()
            .unwrap();
        assert_eq!(output.status.code(), Some(1));
        assert!(output.stdout.is_empty());
        assert!(
            String::from_utf8_lossy(&output.stderr)
                .contains("Schema overrides cannot be used for publish/package preflight"),
            "{output:?}"
        );
        assert_eq!(fs::read_dir(&root.0).unwrap().count(), 0);
    }
}
