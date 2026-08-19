import { createBdd } from 'playwright-bdd';
import { test, expect } from '../fixtures/pages.fixture';

const { When, Then } = createBdd(test);

When('kullanıcı üst menüde {string} linkine tıklar', async ({ header }, name: string) => {
  await header.clickTopLevelLink(name);
});

When("kullanıcı header'daki {string} butonuna tıklar", async ({ header }, name: string) => {
  await header.ctaLink(name).click();
});

When('kullanıcı üst menüde {string} menüsünü açar', async ({ header }, name: string) => {
  await header.openMenu(name);
});

When('kullanıcı alt menüdeki {string} bağlantısına tıklar', async ({ header }, name: string) => {
  await header.subMenuLink(name).click();
});

Then('{string} başlıklı grup görünür', async ({ header }, name: string) => {
  await expect(header.subMenuLink(name)).toBeVisible();
});

Then('{string} linki görünür', async ({ header }, name: string) => {
  await expect(header.subMenuLink(name)).toBeVisible();
});
