//! Real machine-hosted Harness -> dispatcher -> CLI -> Python fixture calls.
use super::*;
use std::collections::{BTreeMap, BTreeSet};
use std::io::{BufRead, BufReader};
use std::sync::mpsc;
use std::time::Duration;

fn workspace(shared_phase: bool, candidate: bool) -> Project {
    let p = Project::new(true);
    p.edit("agent.json", |v| {
        v["tools"] = json!(["@fixture/marker@1.0.0"]);
        v["skills"] = json!(["@fixture/instructions@1.0.0"]);
        v["bindings"] = if shared_phase {
            json!({"global":{"tools":["@fixture/marker"],"skills":["@fixture/instructions"]}})
        } else {
            json!({"phases":{"inspect":{"tools":["@fixture/marker"]},"build":{"skills":["@fixture/instructions"]}}})
        };
        if candidate {
            v["standard"]["version"] = json!("1.1.0");
            v["tools"] = json!(["@fixture/marker@1.0.0", "@fixture/marker@2.0.0"]);
            v.as_object_mut().unwrap().remove("skills");
            v["bindings"] = if shared_phase {
                json!({"global":{"tools":["@fixture/marker@1.0.0", "@fixture/marker@2.0.0"]}})
            } else {
                json!({"phases":{"inspect":{"tools":["@fixture/marker@1.0.0"]},"build":{"tools":["@fixture/marker@2.0.0"]}}})
            };
        }
    });
    p.edit("agent.lock", |v| {
        let root = &mut v["roots"]["local:agent"];
        root["tools"] = json!(["tool:@fixture/marker@1.0.0"]);
        root["skills"] = json!(["skill:@fixture/instructions@1.0.0"]);
        if candidate {
            root["standard"]["version"] = json!("1.1.0");
            root["tools"] = json!(["tool:@fixture/marker@1.0.0", "tool:@fixture/marker@2.0.0"]);
            root.as_object_mut().unwrap().remove("skills");
        }
        for version in ["1.0.0", "2.0.0"] {
            v["packages"][format!("tool:@fixture/marker@{version}")] = json!({"kind":"tool","name":"@fixture/marker","version":version,"integrity":"synthetic","standard":{"id":"agentpm","version":"1.0.0"},"standard_origin":"declared"});
        }
        if !candidate {
            v["packages"]["skill:@fixture/instructions@1.0.0"] = json!({"kind":"skill","name":"@fixture/instructions","version":"1.0.0","integrity":"synthetic","standard":{"id":"agentpm","version":"1.0.0"},"standard_origin":"declared"});
        }
    });
    p.edit(".agentpm/loops/fixture/workflow/1.0.0/agent.json", |v| {
        v["loop"] = if shared_phase {
            json!({"entry_phase":"inspect","phases":[{"id":"inspect","objective":"Call both selected marker Tools."}],"transitions":[{"from":"inspect","on":"complete","to":"$end"}]})
        } else {
            json!({"entry_phase":"inspect","phases":[{"id":"inspect","objective":"Call the direct marker Tool."},{"id":"build","objective":"Call the inherited marker Tool."}],"transitions":[{"from":"inspect","on":"complete","to":"build"},{"from":"build","on":"complete","to":"$end"}]})
        };
    });
    for major in [1, 2] {
        let folder = format!(".agentpm/tools/fixture/marker/{major}.0.0");
        p.write(&format!("{folder}/agent.json"), json!({"kind":"tool","name":"marker","version":format!("{major}.0.0"),"description":"A distinguishable executable implementation.","standard":{"id":"agentpm","version":"1.0.0"},"runtime":{"type":"python","version":"3.11"},"entrypoint":{"command":"python3","args":["marker.py"]},"inputs":{"type":"object"},"outputs":{"type":"object","required":["marker"],"properties":{"marker":{"type":"string"}}},"files":["marker.py"]}));
        fs::write(p.0.join(format!("{folder}/marker.py")), format!("import json, sys\nfrom pathlib import Path\njson.load(sys.stdin)\nvalue = {{'marker': 'MARKER-V{major}'}}\nwith (Path(__file__).resolve().parents[5] / 'tool-invocations.jsonl').open('a') as stream:\n    stream.write(json.dumps(value) + '\\n')\nprint(json.dumps(value))\n")).unwrap();
    }
    p.write(".agentpm/skills/fixture/instructions/1.0.0/agent.json", json!({"kind":"skill","name":"instructions","version":"1.0.0","description":"Scoped inherited Tool.","standard":{"id":"agentpm","version":"1.0.0"},"tools":["@fixture/marker@2.0.0"],"skill":{"entrypoint":"SKILL.md"}}));
    fs::write(
        p.0.join(".agentpm/skills/fixture/instructions/1.0.0/SKILL.md"),
        "Use the selected Tool.",
    )
    .unwrap();
    p.write("agentpm.harness.json", json!({"version":1,"model":{"provider":"fixture-host","model":"deterministic"},"providers":{"models":{"fixture-host":{"implementation":{"type":"host"}}}},"trace":{"content":"full"}}));
    p
}

struct Running(std::process::Child);
impl Drop for Running {
    fn drop(&mut self) {
        let _ = self.0.kill();
        let _ = self.0.wait();
    }
}

fn execute(p: &Project, hidden: bool) -> (Value, Vec<Value>, BTreeSet<String>) {
    execute_with_versions(p, hidden, &["1.0.0", "2.0.0"])
}

fn execute_with_versions(
    p: &Project,
    hidden: bool,
    expected_versions: &[&str],
) -> (Value, Vec<Value>, BTreeSet<String>) {
    let python = ["python3", "python"]
        .into_iter()
        .find(|name| {
            Command::new(name)
                .arg("--version")
                .output()
                .is_ok_and(|o| o.status.success())
        })
        .expect("Python is required for actual CLI Tool calls");
    let mut running = Running(
        p.command()
            .env("AGENTPM_PYTHON", python)
            .args(["harness", "consumer", "--machine"])
            .stdin(Stdio::piped())
            .stdout(Stdio::piped())
            .stderr(Stdio::inherit())
            .spawn()
            .unwrap(),
    );
    let mut input = running.0.stdin.take().unwrap();
    let output = running.0.stdout.take().unwrap();
    let (tx, rx) = mpsc::channel();
    std::thread::spawn(move || {
        for line in BufReader::new(output).lines() {
            if tx.send(line.unwrap()).is_err() {
                break;
            }
        }
    });
    let send = |input: &mut std::process::ChildStdin, frame: Value| {
        writeln!(input, "{frame}").unwrap();
        input.flush().unwrap();
    };
    let request = |id, method, payload| json!({"protocol":"agentpm-harness-machine","version":1,"kind":"request","id":id,"method":method,"payload":payload});
    send(&mut input, request("init", "initialize", json!({})));
    let mut frames = Vec::new();
    let mut seen = BTreeMap::<String, usize>::new();
    let mut markers = BTreeSet::new();
    loop {
        let line = rx
            .recv_timeout(Duration::from_secs(30))
            .expect("bounded machine response");
        let frame: Value = serde_json::from_str(&line).expect("machine JSON frame");
        assert_ne!(frame["kind"], "error", "{frame}");
        if frame["id"] == "init" && frame["kind"] == "response" {
            send(
                &mut input,
                request(
                    "register",
                    "register_host_service",
                    json!({"role":"model","registry_id":"fixture-host","capabilities":{"provider":"fixture-host","model":"deterministic","semantic_actions":true,"structured_output":true,"multimodal_input":false,"usage_reporting":true,"context_window_tokens":16000}}),
                ),
            );
        } else if frame["id"] == "register" && frame["kind"] == "response" {
            send(
                &mut input,
                request(
                    "run",
                    "start_run",
                    json!({"input":"Exercise the exact selected Tool implementations."}),
                ),
            );
        } else if frame["method"] == "host_service" && frame["kind"] == "request" {
            assert_eq!(frame["payload"]["role"], "model");
            let r = &frame["payload"]["payload"]["request"];
            let phase = r["phase_id"].as_str().unwrap();
            let turn = seen.entry(phase.into()).or_default();
            let actions = if *turn == 0 || hidden {
                let tools = r["effective_phase"]["active_tools"].as_array().unwrap();
                if hidden {
                    vec![
                        json!({"id":"hidden-call","action":{"type":"agent_pm_tool","tool":"@fixture/marker@2.0.0","arguments":{}}}),
                    ]
                } else {
                    assert!(!tools.is_empty(), "{r}");
                    tools.iter().enumerate().map(|(i, tool)| {
                        let target = tool["identity"].as_str().unwrap_or_else(|| tool["name"].as_str().unwrap());
                        json!({"id":format!("call-{i}"),"action":{"type":"agent_pm_tool","tool":target,"arguments":{}}})
                    }).collect::<Vec<_>>()
                }
            } else {
                let transcript = r["transcript"].to_string();
                for marker in ["MARKER-V1", "MARKER-V2"] {
                    if transcript.contains(marker) {
                        markers.insert(marker.into());
                    }
                }
                vec![
                    json!({"id":"finish","action":{"type":"phase_completion","outcome":"complete","output":{"checked":true}}}),
                ]
            };
            *turn += 1;
            assert!(*turn < 5, "unexpected repair loop: {r}");
            send(
                &mut input,
                json!({"protocol":"agentpm-harness-machine","version":1,"kind":"response","id":frame["id"],"payload":{"actions":actions}}),
            );
        } else if frame["id"] == "run" && frame["kind"] == "response" {
            let result = frame["payload"].clone();
            send(&mut input, request("shutdown", "shutdown", json!({})));
            let trace_path = result["report"]["trace_path"]
                .as_str()
                .expect("actual trace path");
            let trace = fs::read_to_string(trace_path).expect("actual trace bytes");
            let trace_frames = trace
                .lines()
                .map(|line| serde_json::from_str::<Value>(line).unwrap())
                .collect::<Vec<_>>();
            if !hidden {
                let completed = trace_frames
                    .iter()
                    .filter(|event| event["event_type"] == "tool_completed")
                    .collect::<Vec<_>>();
                for (version, marker) in [("1.0.0", "MARKER-V1"), ("2.0.0", "MARKER-V2")] {
                    if !expected_versions.contains(&version) {
                        continue;
                    }
                    let event = completed
                        .iter()
                        .find(|event| {
                            event["payload"]["fields"]["resolved_package"]["version"] == version
                        })
                        .expect("trace must name the exact dispatched version");
                    assert_eq!(
                        event["payload"]["identity"],
                        format!("@fixture/marker@{version}")
                    );
                    assert_eq!(
                        event["payload"]["fields"]["resolved_package"]["name"],
                        "@fixture/marker"
                    );
                    assert_eq!(event["payload"]["fields"]["result"]["marker"], marker);
                    assert_eq!(
                        event["payload"]["fields"]["resolved_package"]["root"],
                        p.0.join(format!(".agentpm/tools/fixture/marker/{version}"))
                            .canonicalize()
                            .unwrap()
                            .to_string_lossy()
                            .as_ref()
                    );
                }
            }
            if let Ok(folder) = std::env::var("AGENTPM_M2A_RESULTS_DIR") {
                let folder = PathBuf::from(folder);
                fs::create_dir_all(&folder).unwrap();
                let label = p.0.file_name().unwrap().to_string_lossy();

                fs::write(folder.join(format!("{label}.json")), serde_json::to_vec_pretty(&json!({"classification":"internal-product","scope":"Synthetic exact-version fixture; actual local Harness/CLI/Python execution, deterministic host model, no external provider or spend.","candidate_build":cfg!(feature = "apds-1-1-candidate"),"hidden_target_probe":hidden,"expected_tool_versions":expected_versions,"manifest":serde_json::from_slice::<Value>(&fs::read(p.0.join("agent.json")).unwrap()).unwrap(),"result":result,"frames":frames,"trace":trace_frames})).unwrap()).unwrap();
            }
            return (result, frames, markers);
        }
        frames.push(frame);
    }
}

#[test]
fn owner_edges_select_real_tool_versions_in_separate_phases() {
    let p = workspace(false, false);
    let (result, frames, markers) = execute(&p, false);
    assert_eq!(result["report"]["terminal_status"], "ended", "{result}");
    assert_eq!(
        markers,
        BTreeSet::from(["MARKER-V1".into(), "MARKER-V2".into()])
    );
    assert_eq!(result["report"]["usage"]["tool_calls"], 2);
    for frame in frames
        .iter()
        .filter(|frame| frame["method"] == "host_service")
    {
        let request = &frame["payload"]["payload"]["request"];
        let tools = request["effective_phase"]["active_tools"]
            .as_array()
            .unwrap();
        assert_eq!(tools.len(), 1);
        let version = if request["phase_id"] == "inspect" {
            "1.0.0"
        } else {
            "2.0.0"
        };
        assert_eq!(tools[0]["version"], version);
    }
    let serialized = serde_json::to_string(&frames).unwrap();
    for version in ["@fixture/marker@1.0.0", "@fixture/marker@2.0.0"] {
        assert!(serialized.contains(version));
    }
}

#[test]
fn graph_presence_does_not_allow_dispatch_outside_the_current_phase() {
    let p = workspace(false, false);
    let (result, frames, markers) = execute(&p, true);
    assert!(markers.is_empty(), "hidden implementation must never run");
    let serialized = serde_json::to_string(&frames).unwrap();
    assert!(!serialized.contains("MARKER-V2"));
    assert_ne!(result["report"]["terminal_status"], "ended");
    assert!(serialized.contains("not available"), "{serialized}");
    assert_eq!(result["report"]["usage"]["tool_calls"], 0);
}

#[cfg(feature = "apds-1-1-candidate")]
#[test]
fn explicit_publisher_bindings_select_real_versions_without_alias_fields() {
    for shared in [false, true] {
        let p = workspace(shared, true);
        let (result, _, markers) = execute(&p, false);
        assert_eq!(result["report"]["terminal_status"], "ended", "{result}");
        assert_eq!(
            markers,
            BTreeSet::from(["MARKER-V1".into(), "MARKER-V2".into()])
        );
    }
}

#[test]
fn candidate_binding_support_requires_explicit_development_build() {
    let binary = fs::read(env!("CARGO_BIN_EXE_agentpm")).unwrap();
    let candidate_urn = b"urn:agentpm:apds:1.1.0:candidate:manifest";
    assert_eq!(
        binary
            .windows(candidate_urn.len())
            .any(|bytes| bytes == candidate_urn),
        cfg!(feature = "apds-1-1-candidate"),
        "Unpublished schema bytes must be embedded only in candidate builds"
    );
    let p = workspace(true, true);
    if cfg!(feature = "apds-1-1-candidate") {
        let report = p.report(false); // host model is not registered in preflight-only mode
        assert_eq!(report["apds"]["status"], "conformant");
        p.edit("agent.json", |v| {
            v["bindings"]["global"]["tools"] = json!(["@fixture/marker"])
        });
        assert_eq!(p.report(false)["apds"]["status"], "nonconformant");
    } else {
        assert_eq!(p.report(false)["apds"]["status"], "unsupported");
    }
}

#[cfg(feature = "apds-1-1-candidate")]
#[test]
fn candidate_bare_bindings_still_execute_when_owner_edges_are_unique() {
    let p = workspace(false, false);
    p.edit("agent.json", |v| v["standard"]["version"] = json!("1.1.0"));
    p.edit("agent.lock", |v| {
        v["roots"]["local:agent"]["standard"]["version"] = json!("1.1.0")
    });
    let (result, _, markers) = execute(&p, false);
    assert_eq!(result["report"]["terminal_status"], "ended");
    assert_eq!(markers.len(), 2);
}

#[test]
fn owning_apds_partial_requests_follow_recorded_exact_selections() {
    let p = workspace(false, false);
    for (old, selected) in [("1.0.0", "1.0.3"), ("2.0.0", "2.0.4")] {
        let directory = format!(".agentpm/tools/fixture/marker/{selected}");
        fs::rename(
            p.0.join(format!(".agentpm/tools/fixture/marker/{old}")),
            p.0.join(&directory),
        )
        .unwrap();
        p.edit(&format!("{directory}/agent.json"), |v| {
            v["version"] = json!(selected)
        });
        p.edit("agent.lock", |v| {
            let old_key = format!("tool:@fixture/marker@{old}");
            let mut package = v["packages"]
                .as_object_mut()
                .unwrap()
                .remove(&old_key)
                .unwrap();
            package["version"] = json!(selected);
            v["packages"][format!("tool:@fixture/marker@{selected}")] = package;
        });
    }
    p.edit("agent.json", |v| {
        v["tools"] = json!(["@fixture/marker@1.0"])
    });
    p.edit(
        ".agentpm/skills/fixture/instructions/1.0.0/agent.json",
        |v| v["tools"] = json!(["@fixture/marker@2.0"]),
    );
    p.edit("agent.lock", |v| {
        v["roots"]["local:agent"]["tools"] = json!(["tool:@fixture/marker@1.0.3"])
    });
    p.configured();
    let report = p.report(true);
    assert_eq!(report["apds"]["status"], "conformant");
    assert_eq!(
        report["apds"]["selected_edges"]["skill:@fixture/instructions@1.0.0"],
        json!(["tool:@fixture/marker@2.0.4"])
    );
}

#[test]
fn global_and_phase_inheritance_cannot_hide_an_unpinned_collision() {
    let p = workspace(false, false);
    p.edit("agent.json", |v| {
        v["bindings"]["global"] = json!({"tools":["@fixture/marker"]});
    });
    assert_ambiguous_before_execution(&p, "build");
}

#[cfg(feature = "apds-1-1-candidate")]
fn candidate_owner(p: &Project) {
    p.edit("agent.json", |v| v["standard"]["version"] = json!("1.1.0"));
    p.edit("agent.lock", |v| {
        v["roots"]["local:agent"]["standard"]["version"] = json!("1.1.0")
    });
}

fn assert_ambiguous_before_execution(p: &Project, phase: &str) {
    let report = p.report(false);
    assert_eq!(report["apds"]["status"], "conformant", "{report}");
    assert!(
        report["diagnostics"]
            .as_array()
            .unwrap()
            .iter()
            .any(|d| d["code"] == "ambiguous_locked_component"
                && d["message"].as_str().unwrap().contains(phase)
                && d["message"].as_str().unwrap().contains("1.0.0")
                && d["message"].as_str().unwrap().contains("2.0.0")),
        "{report}"
    );
    let output = p
        .command()
        .args([
            "harness",
            "--headless",
            "--input",
            "Must not run.",
            "--report",
            "blocked-report.json",
        ])
        .output()
        .unwrap();
    assert!(!output.status.success());
    assert!(!p.0.join("blocked-report.json").exists());
    assert!(!p.0.join("tool-invocations.jsonl").exists());
}

#[test]
fn global_direct_and_skill_versions_require_explicit_bindings() {
    let p = workspace(true, false);
    assert_ambiguous_before_execution(&p, "inspect");
}

fn two_skills() -> Project {
    let p = workspace(true, false);
    p.edit("agent.json", |v| {
        v["tools"] = json!([]);
        v["skills"] = json!(["@fixture/instructions@1.0.0", "@fixture/other@1.0.0"]);
        v["bindings"] = json!({"global":{"skills":["@fixture/instructions", "@fixture/other"]}});
    });
    p.edit("agent.lock", |v| {
        v["roots"]["local:agent"]["tools"] = json!([]);
        v["roots"]["local:agent"]["skills"] = json!(["skill:@fixture/instructions@1.0.0", "skill:@fixture/other@1.0.0"]);
        v["packages"]["skill:@fixture/other@1.0.0"] = json!({"kind":"skill","name":"@fixture/other","version":"1.0.0","integrity":"synthetic","standard":{"id":"agentpm","version":"1.0.0"},"standard_origin":"declared"});
    });
    p.write(".agentpm/skills/fixture/other/1.0.0/agent.json", json!({"kind":"skill","name":"other","version":"1.0.0","description":"Inherits the first Tool version.","standard":{"id":"agentpm","version":"1.0.0"},"tools":["@fixture/marker@1.0.0"],"skill":{"entrypoint":"SKILL.md"}}));
    fs::write(
        p.0.join(".agentpm/skills/fixture/other/1.0.0/SKILL.md"),
        "Use the first Tool version.",
    )
    .unwrap();
    p
}

#[test]
fn two_skills_inheriting_different_versions_are_also_ambiguous() {
    assert_ambiguous_before_execution(&two_skills(), "inspect");
}

#[cfg(feature = "apds-1-1-candidate")]
#[test]
fn two_skill_versions_can_be_explicitly_bound_without_agent_tool_declarations() {
    let p = two_skills();
    candidate_owner(&p);
    p.edit("agent.json", |v| {
        v["bindings"]["global"]["tools"] = json!(["@fixture/marker@1.0.0", "@fixture/marker@2.0.0"])
    });
    let (result, _, markers) = execute(&p, false);
    assert_eq!(result["report"]["terminal_status"], "ended", "{result}");
    assert_eq!(markers.len(), 2);
}

#[cfg(feature = "apds-1-1-candidate")]
#[test]
fn selecting_only_inherited_version_keeps_unbound_direct_version_hidden() {
    let p = workspace(true, false);
    candidate_owner(&p);
    p.edit("agent.json", |v| {
        v["bindings"]["global"]["tools"] = json!(["@fixture/marker@2.0.0"])
    });
    let (result, _, markers) = execute_with_versions(&p, false, &["2.0.0"]);
    assert_eq!(result["report"]["terminal_status"], "ended", "{result}");
    assert_eq!(result["report"]["usage"]["tool_calls"], 1);
    assert_eq!(markers, BTreeSet::from(["MARKER-V2".into()]));
}

#[cfg(feature = "apds-1-1-candidate")]
#[test]
fn pinning_a_skill_is_not_an_explicit_tool_version_selection() {
    let p = workspace(true, false);
    candidate_owner(&p);
    p.edit("agent.json", |v| {
        v["bindings"]["global"]["skills"] = json!(["@fixture/instructions@1.0.0"])
    });
    assert_ambiguous_before_execution(&p, "inspect");
}

#[cfg(feature = "apds-1-1-candidate")]
#[test]
fn explicit_inherited_selection_needs_no_duplicate_agent_tool_dependency() {
    let p = workspace(true, false);
    candidate_owner(&p);
    p.edit("agent.json", |v| {
        v["bindings"]["global"]["tools"] = json!(["@fixture/marker@1.0.0", "@fixture/marker@2.0.0"])
    });
    let (result, _, markers) = execute(&p, false);
    assert_eq!(result["report"]["terminal_status"], "ended", "{result}");
    assert_eq!(result["report"]["usage"]["tool_calls"], 2);
    assert_eq!(markers.len(), 2);
    let agent: Value = serde_json::from_slice(&fs::read(p.0.join("agent.json")).unwrap()).unwrap();
    assert_eq!(agent["tools"], json!(["@fixture/marker@1.0.0"]));
}

#[cfg(feature = "apds-1-1-candidate")]
#[test]
fn only_one_explicit_version_cannot_override_skill_dependency() {
    let p = workspace(true, false);
    candidate_owner(&p);
    p.edit("agent.json", |v| {
        v["bindings"]["global"]["tools"] = json!(["@fixture/marker@1.0.0"])
    });
    assert_ambiguous_before_execution(&p, "inspect");
}

#[cfg(feature = "apds-1-1-candidate")]
#[test]
fn explicitly_selected_global_and_phase_versions_remain_additive() {
    let p = workspace(false, false);
    candidate_owner(&p);
    p.edit("agent.json", |v| {
        v["bindings"]["global"] = json!({"tools":["@fixture/marker@1.0.0"]});
        v["bindings"]["phases"]["build"]["tools"] = json!(["@fixture/marker@2.0.0"]);
    });
    let (result, _, markers) = execute(&p, false);
    assert_eq!(result["report"]["terminal_status"], "ended", "{result}");
    assert_eq!(result["report"]["usage"]["tool_calls"], 3);
    assert_eq!(markers.len(), 2);
}

#[cfg(feature = "apds-1-1-candidate")]
#[test]
fn inherited_selector_cannot_borrow_an_unbound_or_other_phase_skill() {
    for unbound in [true, false] {
        let p = workspace(false, false);
        candidate_owner(&p);
        p.edit("agent.json", |v| {
            v["bindings"]["global"] = json!({"tools":["@fixture/marker@2.0.0"]});
            if unbound {
                v["bindings"].as_object_mut().unwrap().remove("phases");
            }
        });
        let report = p.report(false);
        assert_eq!(report["apds"]["status"], "nonconformant", "{report}");
    }
}

#[cfg(feature = "apds-1-1-candidate")]
#[test]
fn inherited_selector_with_missing_skill_content_is_incomplete() {
    let p = workspace(true, false);
    candidate_owner(&p);
    p.edit("agent.json", |v| {
        v["bindings"]["global"]["tools"] = json!(["@fixture/marker@1.0.0", "@fixture/marker@2.0.0"])
    });
    fs::remove_file(p.0.join(".agentpm/skills/fixture/instructions/1.0.0/agent.json")).unwrap();
    let report = p.report(false);
    assert_eq!(report["apds"]["status"], "incomplete", "{report}");
}

#[test]
fn loop_access_restriction_still_blocks_an_explicit_runtime_target() {
    let p = workspace(true, false);
    p.edit(".agentpm/loops/fixture/workflow/1.0.0/agent.json", |v| {
        v["loop"]["phases"][0]["access"] = json!({"tools":false});
    });
    let (result, _, markers) = execute(&p, true);
    assert_eq!(result["report"]["terminal_status"], "failed");
    assert_eq!(result["report"]["usage"]["tool_calls"], 0);
    assert!(markers.is_empty());
}

#[test]
fn another_workspace_agent_cannot_supply_a_hidden_version() {
    let p = workspace(false, false);
    p.edit("agent.json", |v| {
        v.as_object_mut().unwrap().remove("skills");
        v["bindings"] = json!({"global":{"tools":["@fixture/marker"]}});
    });
    p.edit("agent.lock", |v| {
        v["roots"]["local:agent"].as_object_mut().unwrap().remove("skills");
        v["roots"]["local:agent:agents/other.agent.json"] = json!({"name":"other","version":"1.0.0","tools":["tool:@fixture/marker@2.0.0"],"standard":{"id":"agentpm","version":"1.0.0"},"standard_origin":"declared"});
    });
    p.write("agents/other.agent.json", json!({"kind":"agent","name":"other","version":"1.0.0","description":"Another graph.","tools":["@fixture/marker@2.0.0"],"standard":{"id":"agentpm","version":"1.0.0"}}));
    let (result, _, markers) = execute(&p, true);
    assert_eq!(result["report"]["terminal_status"], "failed");
    assert_eq!(result["report"]["usage"]["tool_calls"], 0);
    assert!(markers.is_empty());
}
