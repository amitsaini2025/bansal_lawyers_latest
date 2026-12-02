const PREFIX = "b64.";
const ENCODED_MAX = 2_800_000;

/** Hide article HTML from the save request. The database still stores normal HTML. */
export function encodeEditorBody(html: string): string {
  const bytes = new TextEncoder().encode(html);
  let binary = "";
  for (let index = 0; index < bytes.length; index += 0x8000) {
    binary += String.fromCharCode(...bytes.subarray(index, index + 0x8000));
  }
  return PREFIX + btoa(binary);
}

/**
 * Reverse encodeEditorBody. A value without the prefix is returned unchanged
 * so an older editor page still saves.
 */
export function decodeEditorBody(value: string): string {
  const trimmed = value.trim();
  if (!trimmed.startsWith(PREFIX)) return trimmed;
  const payload = trimmed.slice(PREFIX.length);
  if (payload.length > ENCODED_MAX || (payload.length > 0 && !/^[A-Za-z0-9+/]*={0,2}$/.test(payload))) {
    throw new Error("Editor body could not be read.");
  }
  const binary = atob(payload);
  const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}
