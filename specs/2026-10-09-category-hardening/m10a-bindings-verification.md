# M10A Agent Bindings checkpoint

**Builder checks, independent Claude review and owner visual acceptance pass. The user confirmed all hosted CI passed. M10A is complete.**
Read the Agent approved HTML BINDINGS note/inspector alongside the
[D17 decision](m10a-design-decision.md). The final inspector replaces the older
nested cards with open sections, fine dividers and kind-colored fields. Phase
rows begin collapsed and show only their declared kinds; native keyboard expansion
reveals authored references. Existing Loop entry-first discovery/fallback order is
preserved, explicitly a reading aid rather than execution order.

Owner feedback adds the explicit global-scope note (apply in every phase subject
to Loop/runtime policy), the actual-count Memory-operation qualifier (singular and
plural), and square kind labels using the Execution Architecture corner treatment.
The mock's **View execution phase →** link stays inside each expanded phase row;
known phases jump to the selected release, while unavailable phases do not fabricate
a destination.

Direct Memory spaces and lifecycle operations remain separate. The page does not
add inherited Tool candidates, treat operation targets as direct access, or promise
execution. Consumer context is consumer-owned. Populated MCP groups expose named
Tool surfaces; absent top-level groups disappear. Unknown/uninterpretable/unsupported
bindings remain in complete exact-version JSON, including explicit null, rather
than being silently described as empty. Full raw source remains secondary.

Versionless authored text links to an exact current authorized identity only when
kind/name has one resolved candidate. Ambiguous Tool versions do not choose an
arbitrary route. Source and execution links use the actual selected version; native
hash handling opens/focuses the correct disclosure below both sticky surfaces.
Feature-local Agent MDX documents this behavior.

- Seven Bindings route tests pass, plus the two existing prose-floor checks.
- Full verification: **676 web tests**, types/lint/build/format, API/docs/static
  checks in the [final handoff](m10a-verification.md).
- [Browser report](assets/m10a/bindings-browser/report.json): 11 passing scenarios
  at desktop/mobile widths, including 20 phases with long references, empty,
  unknown, unsupported and unavailable states; selected version and cross-tab
  execution/source targets. See desktop/mobile captures in that directory.
- [Replay adapters](assets/m10a/bindings-preview/) render production route/layout
  and CSS with synthetic data. They are builder tooling, never production routes.
  The retained local M5B graph supplies identity examples while new scopes and the
  nonlinear Loop are synthetic inspection fixtures; this is not an APDS lint,
  model/runtime execution, live authorization or public package claim.

Local synthetic preview (while the helper is running):
`http://127.0.0.1:3038/agents/aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa/v1.0.0/bindings`.
The inspector is also available on the owner's ordinary local Agent package routes.
