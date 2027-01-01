const { test, expect } = require('@playwright/test');

const rejected = [
  ['missing title', { description: 'no title' }],
  ['blank title', { title: '   ' }],
  ['priority outside High/Medium/Low', { title: 'x', priority: 'Urgent' }],
  ['due date not YYYY-MM-DD', { title: 'x', due_date: '31-12-2026' }]
];

test('APP-01 health endpoint returns ok', async ({ request }) => {
  const res = await request.get('/api/health');
  expect(res.status()).toBe(200);
  expect((await res.json()).status).toBe('ok');
});

for (const [name, data] of rejected) {
  test(`APP-02 POST rejects ${name} with 400`, async ({ request }) => {
    const res = await request.post('/api/tasks', { data });
    expect(res.status()).toBe(400);
    expect((await res.json()).error).toBeTruthy();
  });
}

for (const query of ['priority=Urgent', 'due_before=tomorrow']) {
  test(`APP-03 GET rejects filter ${query} with 400`, async ({ request }) => {
    expect((await request.get(`/api/tasks?${query}`)).status()).toBe(400);
  });
}

test('APP-04 unknown task id returns 404 on PATCH and DELETE', async ({ request }) => {
  expect((await request.patch('/api/tasks/999999999', { data: { completed: 1 } })).status()).toBe(404);
  expect((await request.delete('/api/tasks/999999999')).status()).toBe(404);
});

test('APP-05 SQL metacharacters in a title are stored as plain text', async ({ request }) => {
  const title = "x'); DROP TABLE tasks; --";
  const created = await (await request.post('/api/tasks', { data: { title } })).json();
  expect(created.title).toBe(title);
  expect((await request.get('/api/tasks')).status()).toBe(200);
  expect((await request.delete(`/api/tasks/${created.id}`)).status()).toBe(200);
});

// Known defects in src/server.js, recorded as skipped until fixed.
test.fixme('APP-06 POST rejects a calendar-impossible due date such as 2026-02-30', async ({ request }) => {
  expect((await request.post('/api/tasks', { data: { title: 'x', due_date: '2026-02-30' } })).status()).toBe(400);
});

test.fixme('APP-07 POST rejects a non-string title with 400 instead of 500', async ({ request }) => {
  expect((await request.post('/api/tasks', { data: { title: 123 } })).status()).toBe(400);
});
