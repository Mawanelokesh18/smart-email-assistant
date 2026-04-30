import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { trigger, style, animate, transition } from '@angular/animations';

@Component({
  selector: 'app-compose-ai',
  standalone: true,
  imports: [CommonModule, FormsModule],
  animations: [
    trigger('fadeIn', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(12px)' }),
        animate('350ms ease', style({ opacity: 1, transform: 'translateY(0)' }))
      ])
    ])
  ],
  template: `
    <div class="compose-page">
      <div class="page-header">
        <h1 class="page-title">🤖 Compose AI Email</h1>
        <p class="page-sub">Describe what you want to say — AI will draft a professional email for you.</p>
      </div>

      <div class="compose-card">
        <!-- Recipient -->
        <div class="field">
          <label class="field-label">To</label>
          <input
            type="email"
            class="field-input"
            placeholder="recipient@company.com"
            [(ngModel)]="recipient"
          />
        </div>

        <!-- Tone selector -->
        <div class="field">
          <label class="field-label">Tone</label>
          <div class="tone-chips">
            <button
              *ngFor="let t of tones"
              class="tone-chip"
              [class.active]="selectedTone === t"
              (click)="selectedTone = t"
            >{{ t }}</button>
          </div>
        </div>

        <!-- Prompt -->
        <div class="field">
          <label class="field-label">Your Prompt</label>
          <textarea
            class="prompt-textarea"
            [(ngModel)]="prompt"
            placeholder="e.g. Ask the client for a meeting tomorrow at 2pm to review the Q4 proposal and discuss next steps for the partnership..."
            rows="5"
          ></textarea>
          <div class="char-count">{{ prompt.length }} / 500</div>
        </div>

        <!-- Generate button -->
        <div class="btn-row">
          <button class="gen-btn" (click)="generateEmail()" [disabled]="loading() || !prompt.trim()">
            <span *ngIf="loading()" class="spinner"></span>
            <i *ngIf="!loading()" class="pi pi-bolt"></i>
            {{ loading() ? 'Generating...' : 'Generate Email' }}
          </button>
          <button class="clear-btn" (click)="reset()" *ngIf="generatedEmail()">
            <i class="pi pi-refresh"></i> Start Over
          </button>
        </div>

        <!-- Generated email -->
        <div *ngIf="generatedEmail()" class="generated-wrap" [@fadeIn]>
          <div class="generated-header">
            <span class="gen-label">✨ Generated Email</span>
            <span class="gen-ready">Ready to send</span>
          </div>
          <div class="generated-body" [innerHTML]="generatedEmail()"></div>
          <div class="gen-actions">
            <button class="toolbar-btn primary">
              <i class="pi pi-send"></i> Send Email
            </button>
            <button class="toolbar-btn" (click)="copyEmail()">
              <i class="pi pi-copy"></i> Copy
            </button>
            <button class="toolbar-btn" (click)="generatedEmail.set('')">
              <i class="pi pi-pencil"></i> Edit Prompt
            </button>
          </div>
        </div>
      </div>

      <!-- Tips card -->
      <div class="tips-card" *ngIf="!generatedEmail()">
        <div class="tips-title">💡 Prompt Tips</div>
        <div class="tips-grid">
          <div class="tip" *ngFor="let tip of tips">
            <div class="tip-icon">{{ tip.icon }}</div>
            <div>
              <div class="tip-label">{{ tip.label }}</div>
              <div class="tip-text">{{ tip.text }}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .compose-page { animation: fadeUp 0.3s ease; max-width: 740px; margin: 0 auto; }
    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(10px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    .page-header { margin-bottom: 24px; }
    .page-title { font-size: 22px; font-weight: 700; color: #1E293B; }
    .page-sub { font-size: 13px; color: #64748B; margin-top: 3px; }
    .compose-card {
      background: #fff;
      border: 1px solid #E2E8F0;
      border-radius: 16px;
      padding: 28px;
      margin-bottom: 16px;
    }
    .field { margin-bottom: 18px; }
    .field-label {
      display: block;
      font-size: 12px;
      font-weight: 600;
      color: #64748B;
      margin-bottom: 6px;
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }
    .field-input {
      width: 100%;
      padding: 10px 13px;
      border: 1.5px solid #E2E8F0;
      border-radius: 10px;
      font-family: inherit;
      font-size: 14px;
      color: #1E293B;
      outline: none;
      transition: border-color 0.15s, box-shadow 0.15s;
    }
    .field-input:focus { border-color: #818CF8; box-shadow: 0 0 0 3px rgba(79,70,229,0.08); }
    .tone-chips { display: flex; gap: 8px; flex-wrap: wrap; }
    .tone-chip {
      padding: 6px 14px;
      border-radius: 99px;
      border: 1.5px solid #E2E8F0;
      background: #fff;
      font-size: 12px;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.15s;
      font-family: inherit;
      color: #64748B;
    }
    .tone-chip:hover { border-color: #818CF8; color: #4F46E5; }
    .tone-chip.active { background: #EEF2FF; color: #4F46E5; border-color: #818CF8; }
    .prompt-textarea {
      width: 100%;
      padding: 12px 14px;
      border: 1.5px solid #E2E8F0;
      border-radius: 10px;
      font-family: inherit;
      font-size: 14px;
      color: #1E293B;
      resize: vertical;
      outline: none;
      line-height: 1.6;
      background: #FAFBFC;
      transition: border-color 0.15s, box-shadow 0.15s;
    }
    .prompt-textarea:focus { border-color: #818CF8; box-shadow: 0 0 0 3px rgba(79,70,229,0.08); background: #fff; }
    .char-count { text-align: right; font-size: 11px; color: #CBD5E1; margin-top: 4px; }
    .btn-row { display: flex; gap: 10px; align-items: center; flex-wrap: wrap; }
    .gen-btn {
      padding: 11px 24px;
      background: linear-gradient(135deg, #4F46E5, #9333EA);
      color: #fff;
      border: none;
      border-radius: 10px;
      font-family: inherit;
      font-size: 14px;
      font-weight: 600;
      cursor: pointer;
      display: flex;
      align-items: center;
      gap: 8px;
      transition: opacity 0.2s, transform 0.15s;
    }
    .gen-btn:hover:not(:disabled) { opacity: 0.9; transform: translateY(-1px); }
    .gen-btn:active { transform: scale(0.98); }
    .gen-btn:disabled { opacity: 0.55; cursor: not-allowed; }
    .clear-btn {
      padding: 10px 18px;
      border-radius: 9px;
      border: 1.5px solid #E2E8F0;
      background: #fff;
      font-family: inherit;
      font-size: 13px;
      cursor: pointer;
      color: #64748B;
      display: flex;
      align-items: center;
      gap: 6px;
      transition: all 0.15s;
    }
    .clear-btn:hover { background: #F8FAFC; }
    .spinner {
      width: 16px;
      height: 16px;
      border: 2px solid rgba(255,255,255,0.4);
      border-top-color: #fff;
      border-radius: 50%;
      animation: spin 0.7s linear infinite;
    }
    @keyframes spin { to { transform: rotate(360deg); } }
    .generated-wrap {
      margin-top: 24px;
      padding: 20px;
      border: 1.5px solid #E2E8F0;
      border-radius: 12px;
      background: #FAFBFC;
    }
    .generated-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 14px;
    }
    .gen-label { font-size: 12px; font-weight: 700; color: #64748B; text-transform: uppercase; letter-spacing: 0.06em; }
    .gen-ready {
      font-size: 11px;
      background: #F0FDF4;
      color: #16A34A;
      padding: 2px 8px;
      border-radius: 99px;
      font-weight: 600;
    }
    .generated-body {
      font-size: 14px;
      line-height: 1.8;
      color: #374151;
      white-space: pre-wrap;
      margin-bottom: 16px;
    }
    .gen-actions { display: flex; gap: 8px; flex-wrap: wrap; }
    .toolbar-btn {
      display: flex;
      align-items: center;
      gap: 6px;
      padding: 8px 16px;
      border-radius: 9px;
      border: 1.5px solid #E2E8F0;
      background: #fff;
      font-size: 13px;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.15s;
      font-family: inherit;
      color: #374151;
    }
    .toolbar-btn:hover { background: #F8FAFC; border-color: #CBD5E1; }
    .toolbar-btn.primary { background: #4F46E5; color: #fff; border-color: #4F46E5; }
    .toolbar-btn.primary:hover { background: #4338CA; }
    .tips-card {
      background: #fff;
      border: 1px solid #E2E8F0;
      border-radius: 14px;
      padding: 20px;
    }
    .tips-title { font-size: 13px; font-weight: 600; color: #1E293B; margin-bottom: 14px; }
    .tips-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
    .tip { display: flex; align-items: flex-start; gap: 10px; }
    .tip-icon { font-size: 18px; flex-shrink: 0; }
    .tip-label { font-size: 12px; font-weight: 600; color: #1E293B; }
    .tip-text { font-size: 12px; color: #64748B; margin-top: 2px; }
    @media (max-width: 600px) { .tips-grid { grid-template-columns: 1fr; } }
  `]
})
export class ComposeAiComponent {
  prompt = '';
  recipient = '';
  selectedTone = 'Professional';
  loading = signal(false);
  generatedEmail = signal('');

  tones = ['Professional', 'Friendly', 'Concise', 'Formal', 'Casual'];

  tips = [
    { icon: '🎯', label: 'Be Specific', text: 'Include key details like dates, names, or context.' },
    { icon: '📋', label: 'State the Goal', text: 'Clearly mention what you want the email to achieve.' },
    { icon: '💬', label: 'Set the Tone', text: 'Choose a tone that fits your relationship with the recipient.' },
    { icon: '⚡', label: 'Keep it Brief', text: 'A short prompt works best — AI will fill in the rest.' },
  ];

  generateEmail() {
    if (!this.prompt.trim()) return;
    this.loading.set(true);
    this.generatedEmail.set('');
    setTimeout(() => {
      this.loading.set(false);
      this.generatedEmail.set(
        `Subject: Follow-up: Meeting Request — Q4 Proposal Review\n\n` +
        `Dear ${this.recipient || '[Recipient]'},\n\n` +
        `I hope this message finds you well. I'm writing to follow up on our recent discussions and would love to schedule some time to connect.\n\n` +
        `Based on your prompt: "${this.prompt.slice(0, 80)}${this.prompt.length > 80 ? '...' : ''}" — here's a ${this.selectedTone.toLowerCase()} draft:\n\n` +
        `I'd like to propose a meeting to review the Q4 proposal in detail and align on our next steps. ` +
        `Please let me know your availability, and I'll send over a calendar invite right away.\n\n` +
        `Looking forward to connecting soon.\n\n` +
        `Best regards,\nAlex Johnson\nProduct Lead, SmartMail Inc.`
      );
    }, 2000);
  }

  copyEmail() {
    navigator.clipboard.writeText(this.generatedEmail());
  }

  reset() {
    this.prompt = '';
    this.recipient = '';
    this.generatedEmail.set('');
  }
}