import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('http://localhost:4200/');
  await page.locator('html').click();
  const deleteButton = page.getByRole('button', { name: 'deletePerformance' })
  
  await expect(deleteButton.nth(5)).toBeVisible()
  
  await deleteButton.nth(5).click();


});