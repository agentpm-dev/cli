//! Only the reviewed M2A delta; this is not a complete APDS 1.1 implementation.
use super::*;

/// Only global Skills and Skills in this exact phase can supply Tool selectors.
/// MCP export membership remains a direct-dependency contract.
pub(super) fn scoped_skills<'a>(value: &'a Value, path: &str) -> Vec<&'a Value> {
    if path != "/bindings/global" && !path.starts_with("/bindings/phases/") {
        return Vec::new();
    }
    array(value.pointer("/bindings/global/skills"))
        .iter()
        .chain(
            (path != "/bindings/global")
                .then(|| value.pointer(path).and_then(|s| s.get("skills")))
                .flatten()
                .into_iter()
                .flat_map(|v| array(Some(v))),
        )
        .collect()
}

pub(super) fn check(value: &Value, file: &str, result: &mut Evaluation) {
    if !is_candidate_manifest(value) {
        return;
    }
    let Some(bindings) = value.get("bindings") else {
        return;
    };
    let scopes = bindings
        .get("global")
        .into_iter()
        .map(|v| ("/bindings/global".to_string(), v))
        .chain(
            bindings
                .get("phases")
                .and_then(Value::as_object)
                .into_iter()
                .flatten()
                .map(|(k, v)| (json_pointer_child("/bindings/phases", k), v)),
        )
        .chain(
            array(bindings.get("mcp"))
                .iter()
                .enumerate()
                .map(|(i, v)| (format!("/bindings/mcp/{i}"), v)),
        );
    for (path, scope) in scopes {
        for collection in ["tools", "skills", "knowledge", "memory", "profiles"] {
            for (i, binding) in array(scope.get(collection)).iter().enumerate() {
                let selector = if collection == "memory" {
                    &binding["package"]
                } else {
                    binding
                };
                let Some((name, version)) = graph::reference(selector) else {
                    continue;
                };
                let rule = if path.starts_with("/bindings/mcp/") {
                    "APDS-BIND-005"
                } else {
                    "APDS-BIND-001"
                };
                if version
                    .as_deref()
                    .is_some_and(|v| semver::Version::parse(v).is_err())
                {
                    result.error(file, &format!("{path}/{collection}/{i}"), rule, "An explicit binding requires a complete exact SemVer, not a range or partial version.");
                    continue;
                }
                let declared = array(value.get(collection))
                    .iter()
                    .filter_map(graph::reference)
                    .filter(|(identity, _)| *identity == name)
                    .collect::<Vec<_>>();
                let matching = declared
                    .iter()
                    .filter(|(_, requested)| {
                        version
                            .as_ref()
                            .is_none_or(|v| graph::version_matches(requested.as_deref(), v))
                    })
                    .count();
                if matching != 1 {
                    if collection == "tools"
                        && matching == 0
                        && version.is_some()
                        && !scoped_skills(value, &path).is_empty()
                    {
                        result
                            .pending_inherited_bindings
                            .insert((file.into(), format!("{path}/{collection}/{i}")));
                        continue;
                    }
                    result.error(file, &format!("{path}/{collection}/{i}"), rule, "Binding must match one declared dependency; an ambiguous bare identity needs an optional exact selector.");
                }
            }
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn binding_candidate_shared_corpus_respects_feature_and_owning_standard() {
        let corpus: Value = serde_json::from_str(include_str!(concat!(
            env!("CARGO_MANIFEST_DIR"),
            "/../../standards/agentpm/1.1.0/conformance/bindings.json"
        )))
        .unwrap();
        for case in corpus["cases"].as_array().unwrap() {
            let value = &case["manifest"];
            let result = evaluate(
                value,
                "candidate-fixture.json",
                Level::Standalone,
                Context::default(),
            )
            .unwrap();
            let expected = if !cfg!(feature = "apds-1-1-candidate")
                && value["standard"]["version"] == "1.1.0"
            {
                "unsupported"
            } else {
                case["expected_status"].as_str().unwrap()
            };
            assert_eq!(
                serde_json::to_value(result.status).unwrap(),
                expected,
                "{}: {:?}",
                case["id"],
                result.issues
            );
        }
    }
}
