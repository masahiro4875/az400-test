const test = require('node:test');
const assert = require('node:assert/strict');
const { once } = require('node:events');
const { createServer, add_num } = require('../server');

async function withServer(run) {
  const server = createServer();
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  const { port } = server.address();

  try {
    await run(`http://127.0.0.1:${port}`);
  } finally {
    server.close();
    await once(server, 'close');
  }
}

test('GET /health returns ok', async () => {
  await withServer(async (baseUrl) => {
    const response = await fetch(`${baseUrl}/health`);
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), { status: 'ok' });
  });
});

test('GET /api/message returns the practice message', async () => {
  await withServer(async (baseUrl) => {
    const response = await fetch(`${baseUrl}/api/message`);
    const body = await response.json();
    assert.equal(response.status, 200);
    assert.match(body.message, /Azure Pipelines CI/);
  });
});

test('GET / returns the HTML page', async () => {
  await withServer(async (baseUrl) => {
    const response = await fetch(baseUrl);
    const body = await response.text();
    assert.equal(response.status, 200);
    assert.match(body, /Azure Pipelines CI Practice/);
  });
});

test('Get /missing returns 404', async () => {
  await withServer(async (baseUrl) => {
    const response = await fetch(`${baseUrl}/missing`);
    assert.equal(response.status, 404);
    assert.deepEqual(await response.json(), { error: 'Not found' });
  });
});

test('valur is 1', () => {
  const value = 1;
  assert.equal(value, 1);
});

test('add test', () => {
  assert.equal(add_num(1, 2), 3);
});
