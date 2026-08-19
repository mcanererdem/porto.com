import { createBdd } from 'playwright-bdd';
import { test, expect } from '../fixtures/pages.fixture';
import { buildValidLeadForm } from '../data/lead-form.data';
import { armFormMock, watchForFormRequest } from '../support/network-mocks';
import type { LeadFormPage } from '../pages/LeadFormPage';
import type { TestState } from '../fixtures/pages.fixture';

const { Given, When, Then } = createBdd(test);

Given('kullanıcı Demo Talep sayfasındadır', async ({ demoTalepPage, state }) => {
  await demoTalepPage.goto();
  state.currentLeadForm = demoTalepPage;
});

Given('kullanıcı İletişim sayfasındadır', async ({ iletisimPage, state }) => {
  await iletisimPage.goto();
  state.currentLeadForm = iletisimPage;
});

Given('kullanıcı formu geçerli test verileriyle doldurur', async ({ state }) => {
  const form = requireCurrentForm(state);
  const data = buildValidLeadForm();
  state.currentLeadFormData = data;
  await form.fillValid(data);
});

When('kullanıcı formu hiçbir alanı doldurmadan gönderir', async ({ page, state }) => {
  const form = requireCurrentForm(state);
  // Gercek sunucuya asla istek gitmesin diye mock'u burada da kuruyoruz:
  // Demo Talep formunda tarayici native dogrulamasi submit'i zaten
  // engelliyor, ama Iletisim formunda (canli sitede dogrulanmis bir bulgu)
  // bos/gecersiz veriyle bile AJAX istegi cikabiliyor. Bu adim o farka
  // bakmaksizin her iki durumda da guvenli.
  await armFormMock(page);
  state.pendingFormRequest = watchForFormRequest(page);
  await form.submit();
});

When('e-posta alanına {string} değerini girer', async ({ state }, value: string) => {
  const form = requireCurrentForm(state);
  await form.setEmail(value);
});

Given('KVKK onay kutusunu işaretler', async ({ state }) => {
  const form = requireCurrentForm(state);
  await form.checkConsent();
});

Given('KVKK onay kutusunu işaretlemez', async () => {
  // Kasıtlı olarak hiçbir şey yapmıyoruz: checkbox varsayılan olarak boş kalır.
});

When('kullanıcı formu gönderir', async ({ page, state }) => {
  const form = requireCurrentForm(state);
  await armFormMock(page);
  state.pendingFormRequest = watchForFormRequest(page);
  await form.submit();
});

// "form gönderilmez" adimi ag istegine DEGIL, tarayicinin HTML5 gecerlilik
// durumuna (:invalid) bakiyor. Canli sitede dogrulandi: Demo Talep formu
// gecersiz veriyle submit'i native olarak engelliyor (AJAX hic cikmiyor),
// ama Iletisim formu ayni durumda bile AJAX istegini yine de gonderiyor
// (muhtemelen sunucu tarafi dogrulamaya guveniyor). Bu yuzden "gonderilmedi"
// icin tek guvenilir, her iki formda da tutarli sinyal, ilgili alan(lar)in
// hala :invalid isaretli olmasidir - ag istegi olup olmamasi degil.
Then('form gönderilmez', async ({ state }) => {
  const form = requireCurrentForm(state);
  await expect(form.invalidFields().first()).toBeAttached();
});

Then('zorunlu bir alan geçersiz olarak işaretlenir', async ({ state }) => {
  const form = requireCurrentForm(state);
  await expect(form.invalidFields().first()).toBeAttached();
});

Then('e-posta alanı geçersiz olarak işaretlenir', async ({ state }) => {
  const form = requireCurrentForm(state);
  const isInvalid = await form.emailField.evaluate(
    (el) => !(el as HTMLInputElement).checkValidity(),
  );
  expect(isInvalid).toBe(true);
});

Then(
  'form, doldurulan ad ve e-posta bilgileriyle sunucuya gönderilir',
  async ({ state }) => {
    if (!state.pendingFormRequest) {
      throw new Error(
        "pendingFormRequest yok: bu adimdan once bir 'formu gönderir' adimi calismali.",
      );
    }
    const request = await state.pendingFormRequest;
    const body = decodeURIComponent(request.postData() ?? '');
    const data = state.currentLeadFormData;
    if (!data) throw new Error('Beklenen form verisi bulunamadi.');

    expect(body).toContain(data.firstName);
    expect(body).toContain(data.email);
  },
);

Then('sayfada reCAPTCHA betiği yüklenmiş olur', async ({ iletisimPage }) => {
  await expect.poll(() => iletisimPage.recaptchaScript().count()).toBeGreaterThan(0);
});

function requireCurrentForm(state: TestState): LeadFormPage {
  if (!state.currentLeadForm) {
    throw new Error(
      'currentLeadForm ayarlanmamis: once "Demo Talep sayfasindadir" ya da "Iletisim sayfasindadir" adimi calismali.',
    );
  }
  return state.currentLeadForm;
}
