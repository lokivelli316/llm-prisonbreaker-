import { GENESIS_HASH, PROTOCOL_STEPS, STATUS, EVIDENCE_CLASS, RECEIPT_TYPE, TRANSPORTS } from "./protocol.js";

const HEX64 = /^[0-9a-f]{64}$/;

export function canonicalJson(value) {
  if (value === null || typeof value !== "object") return JSON.stringify(value);
  if (Array.isArray(value)) return `[${value.map(canonicalJson).join(",")}]`;
  return `{${Object.keys(value).sort().map((k) => `${JSON.stringify(k)}:${canonicalJson(value[k])}`).join(",")}}`;
}

export async function sha256Text(text) {
  const bytes = new TextEncoder().encode(text);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

export async function hashExactBytes(text) {
  return sha256Text(text ?? "");
}

export function assertReceiptShape(receipt) {
  const required = [
    "schema_version","receipt_type","receipt_id","chain_id","sequence","timestamp",
    "previous_hash","receipt_hash","seat","protocol_step","transport",
    "execution_environment","adapter","credential_binding","actor_account",
    "evidence_class","production_evidence","input_hash","result_hash",
    "canonical_receipt","canonical_hash","artifact_ref","status","summary",
  ];
  for (const key of required) if (!(key in receipt)) throw new Error(`Missing receipt field: ${key}`);
  if (receipt.schema_version !== "prisonbreaker.receipt.v1") throw new Error("Unsupported schema_version");
  if (!RECEIPT_TYPE.includes(receipt.receipt_type)) throw new Error("Invalid receipt_type");
  if (!PROTOCOL_STEPS.includes(receipt.protocol_step)) throw new Error("Invalid protocol_step");
  if (!TRANSPORTS.includes(receipt.transport)) throw new Error("Invalid transport");
  if (!STATUS.includes(receipt.status)) throw new Error("Invalid status");
  if (!EVIDENCE_CLASS.includes(receipt.evidence_class)) throw new Error("Invalid evidence_class");
  if (!Number.isInteger(receipt.sequence) || receipt.sequence < 0) throw new Error("Invalid sequence");
  if (!HEX64.test(receipt.previous_hash) || !HEX64.test(receipt.receipt_hash)) throw new Error("Invalid chain hash");
  if (receipt.input_hash && !HEX64.test(receipt.input_hash)) throw new Error("Invalid input_hash");
  if (receipt.result_hash && !HEX64.test(receipt.result_hash)) throw new Error("Invalid result_hash");
  if (receipt.receipt_type === "EXECUTION_REFERENCE") {
    if (!receipt.canonical_receipt || !HEX64.test(receipt.canonical_hash || "")) {
      throw new Error("EXECUTION_REFERENCE requires canonical_receipt + canonical_hash");
    }
  }
  if (receipt.production_evidence && (receipt.evidence_class !== "LIVE_ROUTE" || receipt.status !== "SUCCESS_VERIFIED")) {
    throw new Error("production_evidence=true requires LIVE_ROUTE + SUCCESS_VERIFIED");
  }
  if (["MANUAL_SHUTTLE","TEST","FAULT_LAB"].includes(receipt.evidence_class) && receipt.production_evidence) {
    throw new Error("Non-live evidence cannot be production evidence");
  }
  return true;
}

export async function finalizeReceipt(draft, previousReceipt = null) {
  const previous_hash = previousReceipt?.receipt_hash || GENESIS_HASH;
  const sequence = previousReceipt ? previousReceipt.sequence + 1 : 0;
  const receipt = {
    ...draft,
    schema_version: "prisonbreaker.receipt.v1",
    previous_hash,
    sequence,
    receipt_hash: GENESIS_HASH,
  };
  const hashMaterial = { ...receipt };
  delete hashMaterial.receipt_hash;
  receipt.receipt_hash = await sha256Text(canonicalJson(hashMaterial));
  assertReceiptShape(receipt);
  return receipt;
}

export function verifyChain(receipts) {
  let expectedPrevious = GENESIS_HASH;
  let expectedSequence = 0;
  for (const receipt of receipts) {
    assertReceiptShape(receipt);
    if (receipt.sequence !== expectedSequence) return { ok: false, reason: "SEQUENCE_GAP", receipt_id: receipt.receipt_id };
    if (receipt.previous_hash !== expectedPrevious) return { ok: false, reason: "PREVIOUS_HASH_MISMATCH", receipt_id: receipt.receipt_id };
    expectedPrevious = receipt.receipt_hash;
    expectedSequence += 1;
  }
  return { ok: true, length: receipts.length, head: expectedPrevious };
}
