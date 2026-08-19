import type { Locator, Page } from '@playwright/test';

/**
 * Elementor bu sitede masaustu/tablet/mobil icin ayni menuyu birden fazla kez
 * DOM'a basiyor (breakpoint'e gore CSS ile gizleniyor), bu yuzden role/name
 * bazli sorgular birden fazla eslesme dondurup Playwright'in strict-mode
 * hatasina yol acabiliyor. Bunu onlemek icin her zaman ":visible" filtresiyle
 * ilk gorunen menuyu hedefliyoruz.
 *
 * Bilinen kalan risk: bazi duplike menu bloklari CSS acisindan tam
 * "display:none" olmayabiliyor (ör. offscreen transform), bu durumda
 * ":visible" birden fazla eslesme dondurebilir ve ".first()" ilk DOM
 * sirasindaki ogeyi secer. Sabit 1280x800 masaustu viewport'unda (bkz.
 * playwright.config.ts) bu genelde dogru sonucu verir; testler flaky
 * gozlenirse gercek DOM'daki masaustu header'a ozgu bir class/attribute
 * ile daraltilmasi onerilir.
 */
export class HeaderComponent {
  private readonly page: Page;
  private readonly nav: Locator;

  constructor(page: Page) {
    this.page = page;
    this.nav = page.locator('nav[aria-label="Menü"]:visible').first();
  }

  topLevelLink(name: string): Locator {
    return this.nav.getByRole('link', { name, exact: true }).first();
  }

  async openMenu(name: string): Promise<void> {
    await this.topLevelLink(name).hover();
  }

  subMenuLink(name: string): Locator {
    return this.nav.getByRole('link', { name, exact: true }).first();
  }

  async clickTopLevelLink(name: string): Promise<void> {
    await this.topLevelLink(name).click();
  }

  async clickSubMenuLink(parentName: string, childName: string): Promise<void> {
    await this.openMenu(parentName);
    await this.subMenuLink(childName).click();
  }

  ctaLink(name: string): Locator {
    return this.page
      .getByRole('link', { name, exact: true })
      .and(this.page.locator(':visible'))
      .first();
  }

  demoTalepButton(): Locator {
    return this.ctaLink('Demo Talep Et');
  }

  teklifAlButton(): Locator {
    return this.ctaLink('Teklif Al');
  }
}
