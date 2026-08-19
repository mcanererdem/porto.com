import { createBdd } from 'playwright-bdd';
import { test, expect } from '../fixtures/pages.fixture';

const { Given, When, Then } = createBdd(test);

Given('kullanıcı Blog sayfasındadır', async ({ blogPage }) => {
  await blogPage.goto();
});

Then('en az bir blog yazısı bağlantısı listelenir', async ({ blogPage }) => {
  await expect(blogPage.postLinks().first()).toBeVisible();
  expect(await blogPage.postLinks().count()).toBeGreaterThan(0);
});

When('kullanıcı listedeki ilk blog yazısına tıklar', async ({ blogPage }) => {
  await blogPage.firstPostLink().click();
});

Then('blog yazısının detay sayfası açılır', async ({ page }) => {
  // Blog listeleme /blog/ adresindedir; detay sayfasi farkli bir yol olmali.
  await expect(page).not.toHaveURL(/\/blog\/?$/);
});

// Cucumber Expressions'ta parantez "opsiyonel metin" anlamina geldiginden
// (h1) ifadesindeki parantezleri duz metin olarak eslestirmek icin regex
// kullaniyoruz.
Then(/^sayfada bir ana başlık \(h1\) görünür$/, async ({ page }) => {
  await expect(page.locator('h1').first()).toBeVisible();
});
