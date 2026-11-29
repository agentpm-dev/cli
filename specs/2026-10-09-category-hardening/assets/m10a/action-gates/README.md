# M10A action-gate mutation proof

`ToolActions.test.tsx` contains the seven-kind contract matrix. The unmodified
file and full web suite pass. The three config files prepend a temporary Vite
transform for ComponentGetStarted only: offer Run for every kind, show the
Tool-only Run caption for every kind, or label Template's primary action Install.
All are rejected by the action contract tests. No production source is mutated.

From `agentpm-web`, run `pnpm exec vitest run src/components/packages/ToolActions.test.tsx`
for the baseline. Add `--config <path-to-one-of-these-configs>` for a negative
probe (expected exit 1). Configs retain the builder machine's absolute import of
`vitest.config.ts`; adjust that one path on another checkout. Logs and summary
separate expected test failures from build/import failures.
