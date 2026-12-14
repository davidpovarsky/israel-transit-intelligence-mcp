/** Stop retaining a fetch response when its byte count exceeds the caller's budget. */
export async function readLimitedText(response, maxBytes, message = 'Response too large') {
  const declaredSize = Number(response.headers?.get?.('content-length'));
  if (Number.isFinite(declaredSize) && declaredSize > maxBytes) {
    // Release an unread fetch body as well as rejecting its advertised length.
    try { await response.body?.cancel?.(); } catch { /* Preserve the size error. */ }
    throw new Error(message);
  }

  // Standard Node fetch responses expose a ReadableStream. Retain support for
  // the existing text-only injected fetch adapters used by embedders/tests.
  if (!response.body?.getReader) {
    const text = await response.text();
    if (Buffer.byteLength(text, 'utf8') > maxBytes) throw new Error(message);
    return text;
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  const parts = [];
  let bytes = 0;
  let textBytes = 0;
  const append = text => {
    // Keep the previous decoded UTF-8 size check too: malformed UTF-8 can
    // expand to replacement characters when Response.text() decodes it.
    textBytes += Buffer.byteLength(text, 'utf8');
    if (textBytes > maxBytes) throw new Error(message);
    if (text) parts.push(text);
  };
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > maxBytes) throw new Error(message);
      // Streaming decode preserves UTF-8 characters split across chunks.
      append(decoder.decode(value, { stream: true }));
    }
    append(decoder.decode());
    return parts.join('');
  } catch (error) {
    // Stop pulling on overflow or body failure; keep the original error even
    // when cancellation also fails (for example after the fetch was aborted).
    try { await reader.cancel(); } catch { /* Preserve the original error. */ }
    throw error;
  } finally {
    reader.releaseLock();
  }
}
