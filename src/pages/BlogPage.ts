import type { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class BlogPage extends BasePage {
  protected readonly path = '/blog/';
  private readonly postCards: Locator;

  constructor(page: Page) {
    super(page);
    // Sayfanin ana icerik alani ARIA role="main" tasiyan bir <div>'dir,
    // literal <main> etiketi degildir. Yazi listesindeki her kart
    // "elementor-post" + "type-post" siniflarini tasir; bu, tum sayfayi
    // saran disaridaki tek "type-page" wrapper'indan (WordPress'in kendi
    // sayfa govdesi) onu ayirt etmemizi sagliyor. Site burada da
    // responsive breakpoint'ler icin kartlari birden fazla kez render
    // edebiliyor, bu yuzden ":visible" ile filtreliyoruz (bkz. HeaderComponent).
    this.postCards = page.locator('[role="main"] article.elementor-post:visible');
  }

  postLinks(): Locator {
    return this.postCards.locator('a[href^="https://porto.com.tr/"]');
  }

  firstPostLink(): Locator {
    return this.postCards.first().locator('a[href^="https://porto.com.tr/"]').first();
  }
}
