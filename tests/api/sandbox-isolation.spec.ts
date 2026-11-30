import { expect, test } from '@playwright/test';

test('TC-API-001 | Keep a created user visible only in its sandbox', async ({ request }) => {
  const unique = `pw-${Date.now()}-${Math.random().toString(16).slice(2)}`;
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
