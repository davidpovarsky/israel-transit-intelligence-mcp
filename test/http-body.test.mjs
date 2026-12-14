import test from 'node:test';
import assert from 'node:assert/strict';
import { readLimitedText } from '../server/http-body.mjs';

function responseFromChunks(chunks, { headers = {}, failure, cancelFailure } = {}) {
  const state = { reads: 0, cancelled: false };
  const response = new Response(new ReadableStream({
    pull(controller) {
      const index = state.reads++;
      if (index < chunks.length) controller.enqueue(chunks[index]);
      else if (failure) controller.error(failure);
      else controller.close();
    },
    cancel() {
      state.cancelled = true;
      if (cancelFailure) throw cancelFailure;
    }
  }, { highWaterMark: 0 }), { headers });
  return { response, state };
}

test('keeps Hebrew and emoji intact when every UTF-8 byte arrives separately', async () => {
  const expected = 'שלום 🙂';
  const bytes = new TextEncoder().encode(expected);
  const { response, state } = responseFromChunks(Array.from(bytes, byte => Uint8Array.of(byte)));
  assert.equal(await readLimitedText(response, bytes.byteLength), expected);
  assert.equal(response.body.locked, false);
  assert.equal(state.cancelled, false);
});

test('counts UTF-8 bytes rather than JavaScript character count', async () => {
  const { response, state } = responseFromChunks([new TextEncoder().encode('אב'), Uint8Array.of(32)]);
  await assert.rejects(readLimitedText(response, 3), /Response too large/);
  assert.equal(state.reads, 1);
  assert.equal(state.cancelled, true);
  assert.equal(response.body.locked, false);
});

test('accepts an exact byte boundary and an empty response', async () => {
  assert.equal(await readLimitedText(new Response('abc'), 3), 'abc');
  assert.equal(await readLimitedText(new Response(null), 0), '');
});

test('keeps the decoded UTF-8 budget for malformed input', async () => {
  const response = new Response(Uint8Array.of(0xff));
  await assert.rejects(readLimitedText(response, 1), /Response too large/);
  assert.equal(response.body.locked, false);
});

test('propagates body AbortError unchanged and releases the reader', async () => {
  const failure = new DOMException('fixture body aborted', 'AbortError');
  const { response } = responseFromChunks([Uint8Array.of(65)], { failure });
  await assert.rejects(readLimitedText(response, 10), error => error === failure);
  assert.equal(response.body.locked, false);
});

test('preserves the size error when cancellation also rejects', async () => {
  const { response, state } = responseFromChunks([Uint8Array.of(65, 66)], {
    cancelFailure: new Error('fixture cancellation failed')
  });
  await assert.rejects(readLimitedText(response, 1, 'Provider payload too large'), /Provider payload too large/);
  assert.equal(state.cancelled, true);
  assert.equal(response.body.locked, false);
});

test('preserves header error when cancelling the unread body rejects', async () => {
  const { response, state } = responseFromChunks([Uint8Array.of(65)], {
    headers: { 'content-length': '2' }, cancelFailure: new Error('fixture cancellation failed')
  });
  await assert.rejects(readLimitedText(response, 1), /Response too large/);
  assert.equal(state.reads, 0);
  assert.equal(state.cancelled, true);
  assert.equal(response.body.locked, false);
});

test('retains text-only injected adapter compatibility and its UTF-8 limit', async () => {
  const response = { headers: { get: () => null }, text: async () => 'אב' };
  assert.equal(await readLimitedText(response, 4), 'אב');
  await assert.rejects(readLimitedText(response, 3), /Response too large/);
});
