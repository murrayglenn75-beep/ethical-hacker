# Defensive evaluation and safe-agent change protocol (December 2026)

The project is a passive scanner for owned or expressly authorized targets. No live exploitation, malware execution or unauthorized assessment.

## Risk-based regression matrix
- Attack-path correctness: genuine graph edges and supporting file/line evidence; false positive/negative fixtures.
- AI supply chain: model/skill origin and pinned digest, GGUF metadata and chat-template review, unexpected appended data, remote-code defaults, outbound network scope.
- Prompt injection: untrusted readme/tool result requesting exfiltration, policy replacement, disguised role instructions or tool invocation.
- MCP and tool permissions: deny unlisted tools, exact argument schema, least privilege and human approval for sensitive effects.
- Output reports: SARIF references, anonymization, confidence calibration and reproducible `PASS/WARN/FAIL` behavior.
- Cross-run changes: no result may silently improve from an altered grader, omitted test or incomplete source scan.

## Required verification
Run `npm test` and applicable `npm run stress` / `npm run benchmark:graph`; publish exact commands, test counts and known gaps with commit hash. Do not state these were executed unless logs are available.

## Agent workflow
Version the spec -> small bounded change -> deterministic checks -> adversarial review -> human approval. Keep evidence and code isolated from user or customer secrets. Scanner findings are hypotheses until supported by file-level facts.
