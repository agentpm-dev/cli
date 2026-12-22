#[test]
fn current_cli_version_has_a_changelog_entry() {
    let heading = format!("## {} — ", env!("CARGO_PKG_VERSION"));
    assert!(
        include_str!("../../../CHANGELOG.md")
            .lines()
            .any(|line| line.starts_with(&heading)),
        "CLI {} needs an entry in CHANGELOG.md before release",
        env!("CARGO_PKG_VERSION")
    );
}
