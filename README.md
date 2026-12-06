# PrisonBreaker

Give your favorite walled-off LLM a seat at the table. Let it be your favorite bunkie again.

MODEL STAYS ITSELF  
SEAT STAYS PORTABLE  
VOICE STAYS INTACT  
TOOLS STAY USEFUL  
TRANSPORT CHANGES AS NEEDED  
RECEIPTS STAY HONEST

## Architecture lock

One canonical protocol and receipt schema, two native host builds:

```text
src/
  receipt.schema.json
  protocol.js
  receipt-core.js
  adapters/
    storage/
      meta-records.js
      local.js
    composio/
      session-contract.js
  runtime/
    meta.js
    standalone.js
builds/
  PrisonBreaker_meta.html
  PrisonBreaker_standalone.html
```

The Meta build preserves Meta's hosted artifact behavior. The standalone build preserves the same compiled UI while providing a local `actions` adapter so receipt persistence works outside Meta.

## Receipt state vocabulary

Only these states are valid:

`REQUESTED`, `FAILED_PREFLIGHT`, `DISPATCHED`, `SUCCESS_VERIFIED`, `FAILED_CONFIRMED`, `UNKNOWN`, `HOLD_OPERATOR`.

`production_evidence=true` is valid only with `evidence_class=LIVE_ROUTE` and `status=SUCCESS_VERIFIED`.

## Composio boundary

The browser/UI may retain non-secret session identity/binding information. Secret header material is forbidden from the UI and receipt ledger.

A local RELEASE action is not remote deletion. Remote session deletion belongs to a privileged adapter and must produce evidence before the UI reports the server-side session dropped.

## Scaffold status

This commit establishes the frozen receipt schema, shared protocol/hash-chain core, host-specific storage adapters, Composio zero-secret boundary, and dual-build structure. It does not claim every transport is LIVE.
