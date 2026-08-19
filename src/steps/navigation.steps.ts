import { createBdd } from 'playwright-bdd';
import { test } from '../fixtures/pages.fixture';

const { When } = createBdd(test);

When('kullanıcı üst menüde {string} linkine tıklar', async ({ header }, name: string) => {
  await header.clickTopLevelLink(name);
});

When("kullanıcı header'daki {string} butonuna tıklar", async ({ header }, name: string) => {
  await header.ctaLink(name).click();
});

When("kullanıcı footer'daki {string} bağlantısına tıklar", async ({ footer }, name: string) => {
  await footer.link(name).click();
});
