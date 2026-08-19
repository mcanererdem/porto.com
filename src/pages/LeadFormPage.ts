import type { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export interface LeadFormFieldNames {
  firstName: string;
  lastName: string;
  company: string;
  email: string;
  phone: string;
  topic: string;
  message: string;
}

export interface LeadFormData {
  firstName: string;
  lastName: string;
  email: string;
  company?: string;
  phone?: string;
  topic?: string;
  message?: string;
}

/**
 * Demo Talep ve Iletisim sayfalarindaki formlar ayni Elementor Pro form
 * altyapisini (form_fields[...] adlandirmasi) kullaniyor ama alan adlari,
 * zorunluluklar ve KVKK onay kutusunun varligi sayfadan sayfaya farkliliyor
 * (bkz. DemoTalepPage / IletisimPage). Ortak davranisi burada topluyoruz,
 * sayfaya ozgu farkliliklari somut siniflar saglar.
 */
export abstract class LeadFormPage extends BasePage {
  protected abstract readonly formFieldNames: LeadFormFieldNames;
  protected abstract readonly hasConsentCheckbox: boolean;
  protected abstract readonly form: Locator;

  constructor(page: Page) {
    super(page);
  }

  private fieldByName(name: string): Locator {
    return this.form.locator(`[name="form_fields[${name}]"]`);
  }

  get firstNameField(): Locator {
    return this.fieldByName(this.formFieldNames.firstName);
  }

  get lastNameField(): Locator {
    return this.fieldByName(this.formFieldNames.lastName);
  }

  get companyField(): Locator {
    return this.fieldByName(this.formFieldNames.company);
  }

  get emailField(): Locator {
    return this.fieldByName(this.formFieldNames.email);
  }

  get phoneField(): Locator {
    return this.fieldByName(this.formFieldNames.phone);
  }

  get topicField(): Locator {
    return this.fieldByName(this.formFieldNames.topic);
  }

  get messageField(): Locator {
    return this.fieldByName(this.formFieldNames.message);
  }

  get consentCheckbox(): Locator {
    return this.form.getByRole('checkbox');
  }

  get submitButton(): Locator {
    return this.form.getByRole('button', { name: /gönder/i });
  }

  async fillValid(data: LeadFormData): Promise<void> {
    await this.firstNameField.fill(data.firstName);
    await this.lastNameField.fill(data.lastName);
    await this.emailField.fill(data.email);
    if (data.company) await this.companyField.fill(data.company);
    if (data.phone) await this.phoneField.fill(data.phone);
    if (data.topic) await this.topicField.selectOption({ label: data.topic });
    if (data.message) await this.messageField.fill(data.message);
  }

  async setEmail(value: string): Promise<void> {
    await this.emailField.fill(value);
  }

  async checkConsent(): Promise<void> {
    if (!this.hasConsentCheckbox) {
      throw new Error('Bu formda KVKK onay kutusu bulunmuyor.');
    }
    await this.consentCheckbox.check();
  }

  async submit(): Promise<void> {
    await this.submitButton.click();
  }

  /** Native HTML5 dogrulamasinin engelledigi (:invalid) zorunlu alan sayisi. */
  invalidFields(): Locator {
    return this.form.locator(':invalid');
  }
}
