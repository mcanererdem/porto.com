import type { Locator, Page } from '@playwright/test';

export abstract class BasePage {
  protected readonly page: Page;
  protected abstract readonly path: string;

  constructor(page: Page) {
    this.page = page;
  }

  async goto(): Promise<void> {
    await this.page.goto(this.path, { waitUntil: 'domcontentloaded' });
  }

  currentPath(): string {
    return new URL(this.page.url()).pathname;
  }

  heading(name: string | RegExp, level?: number): Locator {
    return this.page.getByRole('heading', { name, level });
  }
}
