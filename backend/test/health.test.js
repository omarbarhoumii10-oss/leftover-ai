import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createApp } from '../src/app.js';

async function getHealth(options) {
  const server = createApp(options).listen(0, '127.0.0.1');
  await new Promise((resolve) => server.once('listening', resolve));
  try {
    const res = await fetch(`http://127.0.0.1:${server.address().port}/api/health`);
    return { status: res.status, text: await res.text() };
  } finally {
    server.close();
  }
}

test('health reports a missing Gemini key', async () => {
  const { status, text } = await getHealth({});
  assert.equal(status, 200);
  assert.deepEqual(JSON.parse(text), { status: 'ok', geminiConfigured: false });
});

test('health never exposes the Gemini key', async () => {
  const { text } = await getHealth({ geminiApiKey: 'secret-key' });
  assert.equal(JSON.parse(text).geminiConfigured, true);
  assert.ok(!text.includes('secret-key'));
});
