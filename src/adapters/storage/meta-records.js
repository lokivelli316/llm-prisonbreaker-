// META BUILD ONLY.
// Intentionally contains no browser-storage API. Meta's hosted artifact contract owns persistence.

const ACTION_URL = "actions";
const COLLECTION = "prisonbreaker_receipts";

async function action(action, args = {}) {
  const response = await fetch(ACTION_URL, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ action, args: { collection: COLLECTION, ...args } }),
  });
  if (!response.ok) throw new Error(`Meta records action failed: ${response.status}`);
  const payload = await response.json();
  return payload.data;
}

export const metaRecordsStore = Object.freeze({
  kind: "meta-records",
  async list() {
    const data = await action("records.list", {});
    return data?.records ?? [];
  },
  async append(receipt) {
    const data = await action("records.create", {
      value: receipt,
      idempotency_key: receipt.receipt_id,
    });
    return data;
  },
  async archiveAndReset() {
    throw new Error("Meta hosted chain reset must be explicit and externally archived; destructive CLEAR is disabled.");
  },
});
