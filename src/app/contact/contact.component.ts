import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { TranslateService } from '@ngx-translate/core';
import { trigger, state, style, transition, animate } from '@angular/animations';
import { firstValueFrom } from 'rxjs';

interface GeneratedEmailResponse {
  subject: string;
  message: string;
}

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css',
  animations: [
    trigger('fadeInOut', [
      state('void', style({
        opacity: 0
      })),
      transition('void <=> *', animate(350)),
    ]),
  ]
})
export class ContactComponent implements OnInit {
  formLoadedAt: number = Date.now();

  contactForm: FormGroup = this.formBuilder.group({
    email: ['', [Validators.required, Validators.email, Validators.maxLength(150)]],
    subject: ['', Validators.required],
    message: ['', Validators.required],
    privacyPolicy: [false, Validators.requiredTrue],
    aiPrompt: [''],
    website: [''] // Honeypot field (hidden from real users, must stay empty)
  });

  showNotificationEmailSent: boolean = false;
  isSendingEmail: boolean = false;
  justSentEmail: boolean = false;
  sendEmailError: string = '';
  isGeneratingAI: boolean = false;
  aiError: string = '';
  copiedContactLink: boolean = false;

  constructor(
    private formBuilder: FormBuilder,
    private http: HttpClient,
    public translate: TranslateService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.formLoadedAt = Date.now();
  }

  copyContactUrl(): void {
    const url = 'https://www.pedromg.dev';
    const markCopied = () => {
      this.copiedContactLink = true;
      this.cdr.detectChanges();
      setTimeout(() => {
        this.copiedContactLink = false;
        this.cdr.detectChanges();
      }, 2200);
    };

    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(url).then(markCopied).catch(() => {
        this.fallbackCopyText(url);
        markCopied();
      });
    } else {
      this.fallbackCopyText(url);
      markCopied();
    }
  }

  private fallbackCopyText(text: string): void {
    if (typeof document === 'undefined') {
      return;
    }
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
    } catch {
      // ignore
    }
    document.body.removeChild(ta);
  }

  applyQuickPrompt(presetKey: string): void {
    const promptText = this.translate.instant(presetKey);
    this.contactForm.patchValue({ aiPrompt: promptText });
    this.generateEmailWithAI();
  }

  async generateEmailWithAI(): Promise<void> {
    const promptValue = (this.contactForm.get('aiPrompt')?.value || '').trim();
    if (!promptValue || this.isGeneratingAI) {
      return;
    }

    this.isGeneratingAI = true;
    this.aiError = '';

    try {
      const lang = this.translate.currentLang || 'es';
      const response = await firstValueFrom(
        this.http.post<GeneratedEmailResponse>('/api/generate-email', {
          prompt: promptValue,
          language: lang
        })
      );

      if (response?.subject || response?.message) {
        this.contactForm.patchValue({
          subject: response.subject || this.contactForm.get('subject')?.value,
          message: response.message || this.contactForm.get('message')?.value
        });
      }
    } catch (err: any) {
      console.error('AI generate email error:', err);
      const raw = err?.error?.details || err?.error?.error || err?.message;
      let detailMsg = '';
      if (typeof raw === 'string') {
        detailMsg = raw;
      } else if (raw && typeof raw === 'object') {
        detailMsg = raw.message || raw.error || JSON.stringify(raw);
      } else {
        detailMsg = 'Error';
      }
      this.aiError = `${this.translate.instant('AIErrorNotification')} (${detailMsg})`;
    } finally {
      this.isGeneratingAI = false;
      this.cdr.detectChanges();
    }
  }

  onSubmit(e: Event): void {
    e.preventDefault();
    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }
    this.sendEmail(e);
  }

  public async sendEmail(e: Event): Promise<void> {
    e.preventDefault();
    if (this.isSendingEmail) {
      return;
    }

    this.isSendingEmail = true;
    this.sendEmailError = '';
    this.showNotificationEmailSent = false;
    this.justSentEmail = false;
    this.cdr.detectChanges();

    const formValues = {
      subject: this.contactForm.value.subject,
      message: this.contactForm.value.message,
      email: this.contactForm.value.email,
      website: this.contactForm.value.website || '',
      _timestamp: this.formLoadedAt
    };

    try {
      await firstValueFrom(
        this.http.post('/api/send-email', formValues)
      );

      this.showNotificationEmailSent = true;
      this.justSentEmail = true;
      this.contactForm.reset({
        website: '',
        privacyPolicy: false
      });
      this.formLoadedAt = Date.now();

      // Auto dismiss success animation on button after 4s
      setTimeout(() => {
        this.justSentEmail = false;
        this.cdr.detectChanges();
      }, 4000);

      // Auto dismiss banner after 8s
      setTimeout(() => {
        this.showNotificationEmailSent = false;
        this.cdr.detectChanges();
      }, 8000);
    } catch (error: any) {
      console.error('Send email error:', error);
      const raw = error?.error?.details || error?.error?.error || error?.message;
      let errorText = '';
      if (typeof raw === 'string') {
        errorText = raw;
      } else if (raw && typeof raw === 'object') {
        errorText = raw.message || raw.text || JSON.stringify(raw);
      } else {
        errorText = 'Error sending email';
      }
      this.sendEmailError = errorText;
    } finally {
      this.isSendingEmail = false;
      this.cdr.detectChanges();
    }
  }

  closeNotificationEmailSent(): void {
    this.showNotificationEmailSent = false;
    this.cdr.detectChanges();
  }

  getPrivacyLink(): string {
    const lang = this.translate.currentLang || 'es';
    return `/${lang}/${lang === 'en' ? 'privacy-policy' : 'privacidad'}`;
  }
}
