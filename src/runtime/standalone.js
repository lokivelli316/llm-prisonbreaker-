import { localReceiptStore } from "../adapters/storage/local.js";
export const runtime = Object.freeze({
  execution_environment: "STANDALONE_BROWSER",
  storage: localReceiptStore,
  browser_storage_allowed: true,
});
