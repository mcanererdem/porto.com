import type { Page, Request } from '@playwright/test';

const FORM_ENDPOINT_PATTERN = /\/wp-admin\/admin-ajax\.php/;

/**
 * Elementor Pro formlari WordPress'in admin-ajax.php ucuna POST atar. Bu
 * uctan uca suit, gercek Porto Yazilim lead/CRM sistemine sahte kayit
 * dusurmemek icin (ve Iletisim formundaki reCAPTCHA'yi cozmeye
 * calismamak icin - bkz. guvenlik kurallarimiz) bu istegi yakalayip
 * sahte bir basari yaniti donduruyor. Boylece formun DOGRU alanlarla
 * DOGRU endpoint'e istek attigini dogrulayabiliyoruz, gercek bir kayit
 * olusturmadan.
 *
 * NOT: Gercek basari sonrasi Elementor'un DOM'a bastigi mesaj/redirect
 * davranisini bu suit dogrulamiyor; bu, ekip tarafindan bir kerelik
 * kontrollu/staging kosumuyla teyit edilip genisletilebilir.
 *
 * Kullanim (onemli - siralamaya dikkat):
 *   const pending = watchForFormRequest(page); // 1) dinleyiciyi hemen kur (await ETME)
 *   await armFormMock(page);                   // 2) route mock'unun kurulumunu bekle
 *   await form.submit();                       // 3) simdi guvenle tikla
 *   const req = await pending;                 // 4) Then adiminda gercek istegi bekle
 *
 * `watchForFormRequest` sonucunu erken await etmeyin: page.waitForRequest()
 * zaten cagrildigi anda senkron olarak dinlemeye baslar, bu yuzden route
 * kaydi tamamlanmadan submit tetiklenirse istek gercek sunucuya kacabilir.
 */
export function watchForFormRequest(page: Page): Promise<Request> {
  return page.waitForRequest(
    (req) => FORM_ENDPOINT_PATTERN.test(req.url()) && req.method() === 'POST',
    { timeout: 10_000 },
  );
}

export async function armFormMock(page: Page): Promise<void> {
  await page.route(FORM_ENDPOINT_PATTERN, async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        success: true,
        data: { message: 'Mock yanit: gercek sunucuya istek gonderilmedi.' },
      }),
    });
  });
}
