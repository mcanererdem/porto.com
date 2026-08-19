import type { Locator, Page } from '@playwright/test';
import { LeadFormPage, type LeadFormFieldNames } from './LeadFormPage';

export class IletisimPage extends LeadFormPage {
  protected readonly path = '/iletisim/';
  protected readonly hasConsentCheckbox = false;
  protected readonly formFieldNames: LeadFormFieldNames = {
    firstName: 'form_free_consultation_first_name',
    lastName: 'form_free_consultation_last_name',
    company: 'form_free_consultation_company_name',
    email: 'form_free_email',
    phone: 'form_free_consultation_phone',
    topic: 'form_free_topic',
    message: 'message',
  };
  protected readonly form: Locator;

  constructor(page: Page) {
    super(page);
    this.form = page.locator('form[name="porto demo iletişim formu"]');
  }

  /** Bu formda reCAPTCHA yuklu; cozmeye calismiyoruz, sadece varligini dogruluyoruz. */
  recaptchaScript(): Locator {
    return this.page.locator('script[src*="recaptcha"]');
  }
}
