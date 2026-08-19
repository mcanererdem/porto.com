import { test as base } from 'playwright-bdd';
import type { Request } from '@playwright/test';
import { HeaderComponent } from '../pages/HeaderComponent';
import { FooterComponent } from '../pages/FooterComponent';
import { HomePage } from '../pages/HomePage';
import { DemoTalepPage } from '../pages/DemoTalepPage';
import { IletisimPage } from '../pages/IletisimPage';
import { BlogPage } from '../pages/BlogPage';
import type { LeadFormPage, LeadFormData } from '../pages/LeadFormPage';

export interface TestState {
  pendingFormRequest?: Promise<Request>;
  currentLeadForm?: LeadFormPage;
  currentLeadFormData?: LeadFormData;
}

type Fixtures = {
  header: HeaderComponent;
  footer: FooterComponent;
  homePage: HomePage;
  demoTalepPage: DemoTalepPage;
  iletisimPage: IletisimPage;
  blogPage: BlogPage;
  state: TestState;
};

export const test = base.extend<Fixtures>({
  header: async ({ page }, use) => {
    await use(new HeaderComponent(page));
  },
  footer: async ({ page }, use) => {
    await use(new FooterComponent(page));
  },
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },
  demoTalepPage: async ({ page }, use) => {
    await use(new DemoTalepPage(page));
  },
  iletisimPage: async ({ page }, use) => {
    await use(new IletisimPage(page));
  },
  blogPage: async ({ page }, use) => {
    await use(new BlogPage(page));
  },
  // eslint-disable-next-line no-empty-pattern
  state: async ({}, use) => {
    await use({});
  },
});

export { expect } from '@playwright/test';
