import { expect, test } from '@playwright/test';

test('TC-API-001 | Keep a created user visible only in its sandbox', async ({ request }) => {
  const unique = `tc-api-001-${Date.now()}-${Math.random().toString(16).slice(2)}`;
  const sandboxA = `sandbox-a-${unique}`;
  const sandboxB = `sandbox-b-${unique}`;
  const name = `Playwright ${unique}`;

  const created = await request.post('/api/users', {
    headers: { 'X-Sandbox': sandboxA },
    data: { name, job: 'QA Engineer' },
  });
  expect(created.status()).toBe(201);

  const [inA, inB] = await Promise.all([
    request.get(`/api/users?q=${encodeURIComponent(name)}`, { headers: { 'X-Sandbox': sandboxA } }),
    request.get(`/api/users?q=${encodeURIComponent(name)}`, { headers: { 'X-Sandbox': sandboxB } }),
  ]);
  expect(inA.ok()).toBeTruthy();
  expect(inB.ok()).toBeTruthy();
  expect((await inA.json()).data).toHaveLength(1);
  expect((await inB.json()).data).toHaveLength(0);
});

test('TC-API-002 | Accept a user name at the 100-character limit', async ({ request }) => {
  const sandbox = `tc-api-002-${Date.now()}-${Math.random().toString(16).slice(2)}`;
  const name = 'N'.repeat(100);
  const response = await request.post('/api/users', {
    headers: { 'X-Sandbox': sandbox },
    data: { name, job: 'QA Engineer' },
  });

  expect(response.status()).toBe(201);
  expect((await response.json()).data.name).toHaveLength(100);
});

test('TC-API-003 | Reject a user name one character above the limit', async ({ request }) => {
  const sandbox = `tc-api-003-${Date.now()}-${Math.random().toString(16).slice(2)}`;
  const response = await request.post('/api/users', {
    headers: { 'X-Sandbox': sandbox },
    data: { name: 'N'.repeat(101), job: 'QA Engineer' },
  });
  const body = await response.json();

  expect(response.status()).toBe(400);
  expect(body.errors).toEqual(expect.arrayContaining([expect.objectContaining({ field: 'name' })]));
});

test('TC-API-004 | Reject a user request with required fields missing', async ({ request }) => {
  const sandbox = `tc-api-004-${Date.now()}-${Math.random().toString(16).slice(2)}`;
  const response = await request.post('/api/users', {
    headers: { 'X-Sandbox': sandbox },
    data: {},
  });
  const body = await response.json();

  expect(response.status()).toBe(400);
  expect(body.errors).toEqual(expect.arrayContaining([
    expect.objectContaining({ field: 'name' }),
    expect.objectContaining({ field: 'job' }),
  ]));
});
