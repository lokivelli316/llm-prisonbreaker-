import { metaRecordsStore } from "../adapters/storage/meta-records.js";
export const runtime = Object.freeze({
  execution_environment: "META_ARTIFACT_SANDBOX",
  storage: metaRecordsStore,
  browser_storage_allowed: false,
});
