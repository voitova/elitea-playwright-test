import { test, expect } from '@playwright/test';

test('EPAM - Services -> Explore Our Client Work -> Client Work visible', async ({ page }) => {
  // 1. Open the homepage
  await page.goto('https://www.epam.com/');

  // 2. Click on "Services" in the header menu
  await page.getByRole('link', { name: /Services/i }).click();
  await page.waitForLoadState('networkidle');

  // 3. Click on the "Explore Our Client Work" link
  const exploreLink = page.getByRole('link', { name: /Explore Our Client Work/i });
  if (await exploreLink.count() === 0) {
    // Fallback selector if role-based lookup doesn't find the link
    await page.click('text=Explore Our Client Work');
  } else {
    await exploreLink.click();
  }
  await page.waitForLoadState('networkidle');

  // 4. Verify that the text "Client Work" is visible on the page
  await expect(page.locator('text=Client Work')).toBeVisible({ timeout: 15000 });
});