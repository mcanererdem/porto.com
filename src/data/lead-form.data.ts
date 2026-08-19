import type { LeadFormData } from '../pages/LeadFormPage';

/**
 * Testler her calistiginda benzersiz ama acikca sahte oldugu belli olan
 * veriler uretir. "otomasyon.test" alan adi ve "+playwright" etiketi,
 * bu kayitlarin gercek bir musteri talebi olmadigini ayirt etmeyi
 * kolaylastirir (mock kapali kalsa/atlansa bile bir guvenlik agi).
 */
export function buildValidLeadForm(): LeadFormData {
  const uniqueId = Date.now().toString(36);

  return {
    firstName: 'Test',
    lastName: `Otomasyon-${uniqueId}`,
    email: `playwright.otomasyon+${uniqueId}@otomasyon.test`,
    company: 'Playwright Test Otomasyonu',
    phone: '05551234567',
    topic: 'Mikro Ürün Grubu',
    message: 'Bu kayit Playwright uctan uca test otomasyonu tarafindan olusturulmustur.',
  };
}
