import {
  definitionFixture,
  healthFixture,
  securityFixture,
} from "@/test-fixtures/m10b/health";
import { inspectionFixture } from "@/test-fixtures/m9a/inspection";
const q = () => new URLSearchParams(location.search);
export function getHealthDetail(kind) {
  const value = definitionFixture(kind);
  const h = healthFixture(kind),
    s = securityFixture(kind);
  if (location.pathname.includes("/v2.0.0/")) {
    value.version = "2.0.0";
    value.manifest.version = "2.0.0";
    h.version = "2.0.0";
    s.author_signatures = [];
  }
  if (q().has("long")) {
    value.package_slug =
      "@fixture/" + "long-package-name-".repeat(10) + "health-check";
    h.name = value.package_slug;
  }
  if (q().has("legacy")) {
    delete value.manifest.standard;
    h.signals.find((x) => x.signal_key === "apds_declaration").status =
      "advisory";
    h.signals.find(
      (x) => x.signal_key === "apds_declaration",
    ).value.standard_origin = "legacy_inferred";
    h.signals.find((x) => x.signal_key === "apds_conformance").status =
      "not_evaluated";
  }
  if (q().has("mixed")) {
    const v = h.signals.find((x) => x.signal_key === "apds_conformance").value;
    v.levels.packaged.status = "nonconformant";
    v.levels.packaged.issues = [{ rule_id: "APDS-KNOW-001" }];
    v.levels.resolved.status = "incomplete";
  }
  if (q().has("partial")) {
    h.artifacts[0].signals.find((x) => x.signal_key === "malware_scan").status =
      "incomplete";
    h.artifacts[0].signals.find(
      (x) => x.signal_key === "malware_scan",
    ).value.progress = "running";
  }
  if (q().has("failed"))
    h.artifacts
      .at(-1)
      .signals.find((x) => x.signal_key === "malware_scan").value.result =
      "infected";
  if (q().has("expired"))
    h.signals.find(
      (x) => x.signal_key === "registry_attestation",
    ).evidence.valid_until = "2026-11-20T00:00:00Z";
  if (q().has("dense"))
    h.artifacts = Array.from({ length: 20 }, (_, i) => ({
      ...structuredClone(h.artifacts[0]),
      target: "target-" + i + "-" + "long-target-name-".repeat(8),
    }));
  if (q().has("unknown")) h.extensions = { future: "not interpreted" };
  if (q().has("empty")) {
    h.artifacts = [];
    h.signals = [];
    h.extensions = {};
  }
  if (q().has("scan-layout")) {
    const scan = h.artifacts[0].signals.find(
      (x) => x.signal_key === "malware_scan",
    );
    scan.value = {
      progress: "complete",
      result: "clean",
      started_at: "2026-06-21T18:35:00.469255Z",
      finished_at: "2026-06-21T18:40:00.547634Z",
    };
    scan.evidence.check = null;
    scan.evidence.trust_context = null;
    scan.evidence.evaluated_at = "2026-06-21T18:40:00.547634Z";
  }
  return {
    value,
    health: q().has("unavailable") ? undefined : h,
    security: q().has("unavailable") ? undefined : s,
  };
}
export function getAgentInspection() {
  const result = inspectionFixture();
  const state = getHealthDetail("agent");
  return { ...result, agent: state.value, health: state.health };
}
export const getPackageHealth = async () => undefined;
export const getAgent = () => getHealthDetail("agent").value;
export const getAgentSecurity = () => getHealthDetail("agent").security;
export const getAgentVersions = () => ({
  versions: [{ version: "1.0.0" }, { version: "2.0.0" }],
});
export const getTool = () => getHealthDetail("tool").value;
export const getToolSecurity = () => getHealthDetail("tool").security;
export const getToolVersions = () => ({
  versions: [{ version: "1.0.0" }, { version: "2.0.0" }],
});
export const getSkill = () => getHealthDetail("skill").value;
export const getSkillSecurity = () => getHealthDetail("skill").security;
export const getSkillVersions = () => ({
  versions: [{ version: "1.0.0" }, { version: "2.0.0" }],
});
export const getSkillInspection = () => ({
  skill: getHealthDetail("skill").value,
  health: getHealthDetail("skill").health,
});
export const getKnowledge = () => getHealthDetail("knowledge").value;
export const getKnowledgeSecurity = () => getHealthDetail("knowledge").security;
export const getKnowledgeVersions = () => ({
  versions: [{ version: "1.0.0" }, { version: "2.0.0" }],
});
export const getKnowledgeInspection = () => ({
  knowledge: getHealthDetail("knowledge").value,
  health: getHealthDetail("knowledge").health,
});
export const getMemory = () => getHealthDetail("memory").value;
export const getMemorySecurity = () => getHealthDetail("memory").security;
export const getMemoryVersions = () => ({
  versions: [{ version: "1.0.0" }, { version: "2.0.0" }],
});
export const getMemoryInspection = () => ({
  memory: getHealthDetail("memory").value,
  health: getHealthDetail("memory").health,
});
export const getProfile = () => getHealthDetail("profile").value;
export const getProfileSecurity = () => getHealthDetail("profile").security;
export const getProfileVersions = () => ({
  versions: [{ version: "1.0.0" }, { version: "2.0.0" }],
});
export const getProfileInspection = () => ({
  profile: getHealthDetail("profile").value,
  health: getHealthDetail("profile").health,
});
export const getLoop = () => getHealthDetail("loop").value;
export const getLoopSecurity = () => getHealthDetail("loop").security;
export const getLoopVersions = () => ({
  versions: [{ version: "1.0.0" }, { version: "2.0.0" }],
});
export const getLoopInspection = () => ({
  loop: getHealthDetail("loop").value,
  health: getHealthDetail("loop").health,
});
export const getTemplate = () => getHealthDetail("template").value;
export const getTemplateSecurity = () => getHealthDetail("template").security;
export const getTemplateVersions = () => ({
  versions: [{ version: "1.0.0" }, { version: "2.0.0" }],
});
export const getTemplateInspection = () => ({
  template: getHealthDetail("template").value,
  health: getHealthDetail("template").health,
});
