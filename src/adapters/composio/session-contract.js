// PrisonBreaker browser/UI boundary for Composio sessions.
// SECRET MATERIAL MUST NOT ENTER THIS OBJECT.

export function publicSessionBinding({ session_id, credential_binding, mcp_url = "" }) {
  if (!session_id) throw new Error("session_id is required");
  return Object.freeze({
    session_id,
    credential_binding: credential_binding || `composio-session:${session_id}`,
    mcp_url,
  });
}

export function assertNoSecretMaterial(value) {
  const text = JSON.stringify(value ?? {}).toLowerCase();
  const forbidden = ["x-api-key","x-user-api-key","authorization","bearer ","api_key","apikey"];
  const hit = forbidden.find((token) => text.includes(token));
  if (hit) throw new Error(`Secret material rejected at browser boundary: ${hit}`);
  return true;
}

export const COMPOSIO_LIFECYCLE = Object.freeze({
  mint: "PRIVILEGED_ADAPTER_REQUIRED",
  claim: "UI_MAY_RECORD_NON_SECRET_SESSION_ID",
  release_local: "CLEAR_VIEW_ONLY",
  delete_remote: "PRIVILEGED_ADAPTER_REQUIRED",
});
