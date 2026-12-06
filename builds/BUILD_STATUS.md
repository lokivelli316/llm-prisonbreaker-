# Build status

## PrisonBreaker_meta.html
Preserved from the supplied Meta artifact export through the conversation file reader. Meta-native records persistence remains intact.

## PrisonBreaker_standalone.html
Derived from the same compiled UI. Adds a local browser-side `actions` adapter so the existing receipt ledger can function outside Meta without changing the visible application.

## HOLD
The shared `prisonbreaker.receipt.v1` schema and hash-chain core are frozen under `src/`, but the compiled Meta-derived UI has not yet been migrated to emit every new v1 field, chained receipt hash, locked M1 status, or production-evidence rule.

The Composio browser boundary is scaffolded, but remote session deletion is not implemented in browser code. A local RELEASE must not be treated as remote session deletion evidence.

No transport beyond the evidence actually available should be promoted to LIVE.
