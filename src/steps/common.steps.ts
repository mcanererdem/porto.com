import { createBdd } from 'playwright-bdd';
import { test, expect } from '../fixtures/pages.fixture';

const { Given, Then } = createBdd(test);

Given('kullanıcı Porto Yazılım ana sayfasındadır', async ({ homePage }) => {
  await homePage.goto();
});

Then('adres {string} ile biter', async ({ page }, path: string) => {
  await expect(page).toHaveURL(new RegExp(`${escapeForRegex(path)}$`));
});

Then('{string} başlığı görünür', async ({ page }, text: string) => {
  await expect(page.getByRole('heading', { name: text })).toBeVisible();
});

function escapeForRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
