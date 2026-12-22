import { ChangeDetectorRef, OnDestroy, Pipe, PipeTransform } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { Subscription } from 'rxjs';

@Pipe({
  name: 'validationTranslate',
  pure: false
})
export class ValidationTranslatePipe implements PipeTransform, OnDestroy {
  private readonly subscriptions = new Subscription();

  // Existing backend field spellings are mapped to the single canonical label.
  // New normal labels such as "First Name" need no entry here.
  private readonly aliases: { [key: string]: string } = {
    accountno: 'Account No',
    accountnumber: 'Account No',
    holdername: 'Holder Name',
    accounttype: 'Account Type',
    availabilty: 'Availability',
    dateofbirth: 'Date of Birth',
    dob: 'Date of Birth',
    loginid: 'Login Id',
    emailid: 'Email ID',
    registrationno: 'Registration No',
    timetable: 'Timetable',
    booked: 'Book',
    null: 'Record',
    yourprofile: 'Profile',
    savings: 'Savings Account',
    current: 'Current Account'
  };

  constructor(
    private readonly translate: TranslateService,
    private readonly cdr: ChangeDetectorRef
  ) {
    // Refresh when switching language or when the translation files finish loading.
    this.subscriptions.add(translate.onLangChange.subscribe(() => cdr.markForCheck()));
    this.subscriptions.add(translate.onTranslationChange.subscribe(() => cdr.markForCheck()));
    this.subscriptions.add(translate.onDefaultLangChange.subscribe(() => cdr.markForCheck()));
  }

  transform(value: string | null | undefined): string {
    if (value == null || value === '') return '';

    const original = String(value);
    const message = original.trim();

    if (/^(?:no record found|record not found)[.!]*$/i.test(message)) {
      return this.lookup('Messages.RecordNotFound', {}, original);
    }

    if (/^user (?:has been )?registered successfully[.!]*$/i.test(message)) {
      return this.lookup('Messages.Registered', {}, original);
    }

    if (/^(?:user )?logout successfully[.!]*$/i.test(message)) {
      return this.lookup('Messages.LoggedOut', {}, original);
    }

    const report = /^Report template not found:\s*(.+)$/i.exec(message);
    if (report) {
      return this.lookup('Messages.ReportTemplateNotFound',
        { field: this.field(report[1]) }, original);
    }

    const username = /^User not found with username\s*:\s*(.+)$/i.exec(message);
    if (username) {
      return this.lookup('Messages.UserNotFound', { username: username[1] }, original);
    }

    const match = /^(.+?)\s+(is required|is invalid|already exists?|added successfully|updated successfully)[.!]*$/i.exec(message);

    if (match) {
      const prefix = match[1].trim();
      const suffix = match[2].toLowerCase();
      let key: string;

      switch (suffix) {
        case 'is required':
          key = 'Messages.Required';
          break;
        case 'is invalid':
          key = 'Messages.Invalid';
          break;
        case 'already exist':
        case 'already exists':
          key = 'Messages.AlreadyExists';
          break;
        case 'added successfully':
          key = 'Messages.Added';
          break;
        case 'updated successfully':
          key = 'Messages.Updated';
          break;
        default:
          return this.lookup(message, {}, original);
      }

      // These DTO getTableName() values differ from their field labels.
      const entity = key === 'Messages.Added' || key === 'Messages.Updated';
      let field = prefix;
      if (entity && prefix.toLowerCase() === 'registrationno') field = 'Vehicle';
      if (entity && prefix.toLowerCase() === 'account number') field = 'Account';

      return this.lookup(key, { field: this.field(field) }, original);
    }

    // List values from older records (e.g. 2 Years) reuse the existing duration key.
    const years = /^([1-5])\s+years?$/i.exec(message);
    if (years) return this.lookup(years[1] + ' Year', {}, original);

    // Ordinary messages and dropdown values still use the normal JSON lookup.
    const key = this.aliases[this.normalized(message)] || message;
    return this.lookup(key, {}, key);
  }

  private field(value: string): string {
    const name = value.trim();
    const alias = this.aliases[this.normalized(name)];
    if (alias) return this.lookup(alias, {}, alias);

    // Handle a backend column prefix such as firstName as well as First Name.
    const words = name.replace(/([a-z0-9])([A-Z])/g, '$1 $2')
      .replace(/_/g, ' ').replace(/\s+/g, ' ').trim();
    const title = words.replace(/\b\w/g, letter => letter.toUpperCase());
    const direct = this.translate.instant(name);
    if (typeof direct === 'string' && direct !== name) return direct;
    return this.lookup(title, {}, title);
  }

  private normalized(value: string): string {
    return value.replace(/[\s_-]+/g, '').toLowerCase();
  }

  private lookup(key: string, params: { [key: string]: string }, fallback: string): string {
    const result = this.translate.instant(key, params);
    return typeof result === 'string' && result !== key ? result : fallback;
  }

  ngOnDestroy(): void {
    this.subscriptions.unsubscribe();
  }
}
