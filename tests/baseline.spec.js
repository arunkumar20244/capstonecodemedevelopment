const { test, expect } = require('@playwright/test');
const { randomUUID } = require('node:crypto');

test('task lifecycle with priority, due date, complete, and delete', async ({ page }) => {
  const taskTitle = `Capstone Priority Task ${randomUUID()}`;
  await page.goto('/');
  await page.fill('#title', taskTitle);
  await page.fill('#jira', 'KAN-216');
  await page.selectOption('#priority', 'High');
  await page.fill('#dueDate', '2026-12-31');
  await page.fill('#desc', 'Verifies full CRUD + priority + due date');
  await page.click('#addBtn');

  const taskRow = page.locator('.task-item', { hasText: taskTitle });
  await expect(taskRow).toBeVisible();
  await expect(taskRow).toContainText('High');
  await expect(taskRow).toContainText('2026-12-31');

  await taskRow.locator('button', { hasText: 'Complete' }).click();
  await expect(taskRow).toHaveClass(/done/);

  await taskRow.locator('button', { hasText: 'Delete' }).click();
  await expect(taskRow).toHaveCount(0);
});
