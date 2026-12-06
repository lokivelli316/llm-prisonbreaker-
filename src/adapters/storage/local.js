// STANDALONE BUILD ONLY.

const ACTIVE_KEY = "prisonbreaker.receipts.active.v1";
const ARCHIVE_KEY = "prisonbreaker.receipts.archives.v1";

function parse(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key) || JSON.stringify(fallback)); }
  catch { return fallback; }
}

function write(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

export const localReceiptStore = Object.freeze({
  kind: "localStorage",
  async list() {
    return parse(ACTIVE_KEY, []);
  },
  async append(receipt) {
    const records = parse(ACTIVE_KEY, []);
    records.push(receipt);
    write(ACTIVE_KEY, records);
    return receipt;
  },
  async archiveAndReset(reason = "OPERATOR_RESET") {
    const records = parse(ACTIVE_KEY, []);
    const archives = parse(ARCHIVE_KEY, []);
    archives.push({
      archived_at: new Date().toISOString(),
      reason,
      chain_id: records[0]?.chain_id ?? null,
      head_hash: records.at(-1)?.receipt_hash ?? null,
      records,
    });
    write(ARCHIVE_KEY, archives);
    write(ACTIVE_KEY, []);
    return { archived: records.length };
  },
});
