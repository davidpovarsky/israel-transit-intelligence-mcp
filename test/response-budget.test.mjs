import test from 'node:test';
import assert from 'node:assert/strict';
import { getCurlbusArrivals, getRailServiceUpdates } from '../server/live-server.mjs';
import { callBusNearby } from '../server/busnearby-server.mjs';
import { callOpenBus } from '../server/openbus-server.mjs';

const NOW = () => new Date('2026-12-14T12:00:00Z');
const encoder = new TextEncoder();

// Finite local responses only: no sockets, provider traffic, or stress load.
function streamed(parts, headers = {}) {
  const state = { pulls: 0, cancelled: false, closed: false };
  const body = new ReadableStream({
    pull(controller) {
      const index = state.pulls++;
      if (index < parts.length) controller.enqueue(encoder.encode(parts[index]));
      else { state.closed = true; controller.close(); }
    },
    cancel() { state.cancelled = true; }
  }, { highWaterMark: 0 });
  return { response: new Response(body, { headers }), state };
}

const cases = [
  {
    name: 'Curlbus arrivals', limit: 160000,
    call: fetchFn => getCurlbusArrivals({ stop_code: '5200' }, fetchFn, NOW),
    message: /Provider payload too large/
  },
  {
    name: 'official rail notices', limit: 1100000,
    call: fetchFn => getRailServiceUpdates(fetchFn, NOW),
    message: /Provider payload too large/
  },
  {
    name: 'BusNearby directions', limit: 950000,
    call: fetchFn => callBusNearby('directions', {
      fromPlace: 'Jerusalem::31.778,35.235', toPlace: 'Tel Aviv::32.080,34.780'
    }, fetchFn, NOW),
    message: /Response too large/
  },
  {
    name: 'OpenBus agencies', limit: 1800000,
    call: fetchFn => callOpenBus('list_agencies', {}, fetchFn, NOW),
    message: /Response too large/
  }
];

for (const example of cases) {
  test(`${example.name} cancels a declared oversized response without reading it`, async () => {
    const { response, state } = streamed(['unused'], { 'content-length': String(example.limit + 1) });
    const result = await example.call(async () => response);
    assert.equal(result.isError, true);
    assert.match(result.content[0].text, example.message);
    assert.equal(state.pulls, 0);
    assert.equal(state.cancelled, true);
    assert.equal(response.body.locked, false);
  });

  for (const contentLength of [undefined, '1']) {
    test(`${example.name} stops streaming at its unchanged budget (${contentLength ? 'short' : 'absent'} Content-Length)`, async () => {
      const headers = contentLength ? { 'content-length': contentLength } : {};
      const { response, state } = streamed([' '.repeat(example.limit), ' ', 'unread tail'], headers);
      const result = await example.call(async () => response);
      assert.equal(result.isError, true);
      assert.match(result.content[0].text, example.message);
      assert.equal(state.pulls, 2);
      assert.equal(state.cancelled, true);
      assert.equal(state.closed, false);
      assert.equal(response.body.locked, false);
    });
  }
}

test('Nominatim fallback cancels its own oversized response and preserves primary failure', async () => {
  const { response, state } = streamed([' '.repeat(35000), ' ', 'unread tail']);
  let calls = 0;
  const result = await callBusNearby('geocode', { query: 'Synthetic geocode budget fixture' }, async url => {
    calls++;
    return url.startsWith('https://api.busnearby.co.il') ? new Response('', { status: 403 }) : response;
  }, NOW);
  assert.equal(calls, 2);
  assert.equal(result.isError, true);
  const detail = JSON.parse(result.content[0].text);
  assert.equal(detail.provider_code, 'PROVIDER_FORBIDDEN');
  assert.equal(detail.http_status, 403);
  assert.match(detail.geocoding_fallback_error, /Nominatim response too large/);
  assert.equal(state.pulls, 2);
  assert.equal(state.cancelled, true);
  assert.equal(response.body.locked, false);
});
