export const PRISONBREAKER_PROTOCOL_VERSION = "prisonbreaker.protocol.v1";

export const PROTOCOL_STEPS = Object.freeze([
  "HELLO",
  "CLAIM_SEAT",
  "GET_BRIEF",
  "ASK",
  "ANSWER",
  "SUBMIT_ARTIFACT",
  "SUBMIT_RECEIPT",
  "RELEASE_SEAT",
]);

export const TRANSPORTS = Object.freeze([
  "document","artifact","browser","composio","mcp","webhook","api",
]);

export const TRANSPORT_STATE = Object.freeze({
  document: "MANUAL_LIVE",
  composio: "SNIPPET_ONLY",
  artifact: "CONTRACT_ONLY",
  browser: "CONTRACT_ONLY",
  mcp: "CONTRACT_ONLY",
  webhook: "PLANNED",
  api: "PLANNED",
});

export const STATUS = Object.freeze([
  "REQUESTED","FAILED_PREFLIGHT","DISPATCHED","SUCCESS_VERIFIED",
  "FAILED_CONFIRMED","UNKNOWN","HOLD_OPERATOR",
]);

export const EVIDENCE_CLASS = Object.freeze([
  "MANUAL_SHUTTLE","LIVE_ROUTE","TEST","FAULT_LAB",
]);

export const RECEIPT_TYPE = Object.freeze([
  "CANONICAL_EXECUTION","EXECUTION_REFERENCE",
]);

export const GENESIS_HASH = "0".repeat(64);
