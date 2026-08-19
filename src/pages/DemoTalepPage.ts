import type { Locator, Page } from '@playwright/test';
import { LeadFormPage, type LeadFormFieldNames } from './LeadFormPage';

export class DemoTalepPage extends LeadFormPage {
  protected readonly path = '/demo-talep/';
  protected readonly hasConsentCheckbox = true;
  protected readonly formFieldNames: LeadFormFieldNames = {
    firstName: 'form_support_first_name',
    lastName: 'form_support_last_name',
    company: 'form_support_company_name',
    email: 'form_support_email',
    phone: 'form_support_phone',
    topic: 'form_free_topic',
    message: 'form_support_message',
  };
  protected readonly form: Locator;

  constructor(page: Page) {
    super(page);
    this.form = page.locator('form[name="Schedule a Free Consultation"]');
  }
}
