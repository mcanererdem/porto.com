import type { Locator, Page } from '@playwright/test';

/**
 * Footer da (header gibi) responsive breakpoint'ler icin ayni linkleri
 * DOM'da birden fazla kez basiyor; ayni ":visible" + "ilk gorunen" stratejisi
 * burada da kullaniliyor (bkz. HeaderComponent).
 */
export class FooterComponent {
  private readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  link(name: string): Locator {
    return this.page
      .locator('footer')
      .getByRole('link', { name, exact: true })
      .and(this.page.locator(':visible'))
      .first();
  }
}
