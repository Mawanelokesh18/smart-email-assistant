import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface ToggleSetting { label: string; description: string; enabled: boolean; }

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="settings-page">
      <div class="page-header">
        <h1 class="page-title">Settings</h1>
        <p class="page-sub">Manage your integrations, preferences, and account settings.</p>
      </div>

      <div class="settings-grid">

        <!-- Gmail Integration -->
        <div class="settings-card">
          <div class="card-icon">📧</div>
          <h3 class="card-title">Gmail Integration</h3>
          <p class="card-sub">Connect your Gmail account to automatically sync and analyze emails.</p>
          <div class="status-row">
            <div class="status-dot" [class.connected]="gmailConnected()"></div>
            <span class="status-text">{{ gmailConnected() ? 'Connected' : 'Not connected' }}</span>
          </div>
          <div class="btn-group">
            <button class="card-btn primary" (click)="connectGmail()" [disabled]="connecting()">
              <span *ngIf="connecting()" class="spinner sm"></span>
              <i *ngIf="!connecting()" class="pi pi-link"></i>
              {{ connecting() ? 'Connecting...' : (gmailConnected() ? 'Reconnect' : 'Connect Gmail') }}
            </button>
            <button class="card-btn" (click)="syncInbox()" [disabled]="syncing()">
              <i class="pi pi-refresh" [class.pi-spin]="syncing()"></i>
              {{ syncing() ? 'Syncing...' : 'Sync Inbox' }}
            </button>
          </div>
          <div class="toggle-list">
            <div class="toggle-row" *ngFor="let s of gmailSettings">
              <div class="toggle-info">
                <div class="toggle-label">{{ s.label }}</div>
                <div class="toggle-desc">{{ s.description }}</div>
              </div>
              <button class="toggle-btn" [class.on]="s.enabled" (click)="s.enabled = !s.enabled"></button>
            </div>
          </div>
        </div>

        <!-- AI Preferences -->
        <div class="settings-card">
          <div class="card-icon">🤖</div>
          <h3 class="card-title">AI Preferences</h3>
          <p class="card-sub">Customize how the AI assistant handles your emails and generates responses.</p>
          <div class="toggle-list">
            <div class="toggle-row" *ngFor="let s of aiSettings">
              <div class="toggle-info">
                <div class="toggle-label">{{ s.label }}</div>
                <div class="toggle-desc">{{ s.description }}</div>
              </div>
              <button class="toggle-btn" [class.on]="s.enabled" (click)="s.enabled = !s.enabled"></button>
            </div>
          </div>
          <div class="select-field">
            <label class="select-label">Response Tone</label>
            <select class="select-input" [(ngModel)]="responseTone">
              <option *ngFor="let t of tones" [value]="t">{{ t }}</option>
            </select>
          </div>
          <div class="select-field">
            <label class="select-label">AI Model</label>
            <select class="select-input" [(ngModel)]="aiModel">
              <option *ngFor="let m of aiModels" [value]="m">{{ m }}</option>
            </select>
          </div>
        </div>

        <!-- Notifications -->
        <div class="settings-card">
          <div class="card-icon">🔔</div>
          <h3 class="card-title">Notifications</h3>
          <p class="card-sub">Control when and how SmartMail alerts you about important emails.</p>
          <div class="toggle-list">
            <div class="toggle-row" *ngFor="let s of notifSettings">
              <div class="toggle-info">
                <div class="toggle-label">{{ s.label }}</div>
                <div class="toggle-desc">{{ s.description }}</div>
              </div>
              <button class="toggle-btn" [class.on]="s.enabled" (click)="s.enabled = !s.enabled"></button>
            </div>
          </div>
        </div>

        <!-- Account & Plan -->
        <div class="settings-card">
          <div class="card-icon">🌐</div>
          <h3 class="card-title">Account & Plan</h3>
          <p class="card-sub">Manage your subscription and billing details.</p>
          <div class="plan-card">
            <div class="plan-badge">PRO</div>
            <div class="plan-name">Pro Plan</div>
            <div class="plan-details">Renews Dec 1, 2025 · $29/month</div>
            <div class="plan-features">
              <div class="plan-feature" *ngFor="let f of planFeatures">✓ {{ f }}</div>
            </div>
          </div>
          <button class="card-btn" style="width:100%;margin-top:12px;justify-content:center">
            <i class="pi pi-credit-card"></i> Manage Billing
          </button>
          <button class="card-btn danger" style="width:100%;margin-top:8px;justify-content:center">
            <i class="pi pi-sign-out"></i> Disconnect Account
          </button>
        </div>

      </div>
    </div>
  `,
  styles: [`
    .settings-page { animation: fadeUp 0.3s ease; }
    @keyframes fadeUp { from { opacity:0; transform:translateY(10px) } to { opacity:1; transform:translateY(0) } }
    .page-header { margin-bottom: 24px; }
    .page-title { font-size: 22px; font-weight: 700; color: #1E293B; }
    .page-sub { font-size: 13px; color: #64748B; margin-top: 3px; }
    .settings-grid { display:grid; grid-template-columns:1fr 1fr; gap:16px; }
    .settings-card { background:#fff; border:1px solid #E2E8F0; border-radius:14px; padding:24px; }
    .card-icon { font-size:22px; margin-bottom:10px; }
    .card-title { font-size: 15px; font-weight: 700; color: #1E293B; margin-bottom: 4px; }
    .card-sub { font-size: 12px; color: #64748B; margin-bottom: 16px; line-height:1.5; }
    .status-row { display:flex; align-items:center; gap:6px; margin-bottom:14px; }
    .status-dot { width:8px; height:8px; border-radius:50%; background:#CBD5E1; }
    .status-dot.connected { background:#22C55E; box-shadow:0 0 0 3px rgba(34,197,94,.15); }
    .status-text { font-size:12px; color:#64748B; font-weight:500; }
    .btn-group { display:flex; gap:8px; margin-bottom:16px; }
    .card-btn { display:flex; align-items:center; gap:6px; padding:8px 14px; border-radius:9px; border:1.5px solid #E2E8F0; background:#fff; font-size:12.5px; font-weight:500; cursor:pointer; transition:all .15s; font-family:inherit; color:#374151; white-space:nowrap; }
    .card-btn:hover:not(:disabled) { background:#F8FAFC; border-color:#CBD5E1; }
    .card-btn.primary { background:#4F46E5; color:#fff; border-color:#4F46E5; }
    .card-btn.primary:hover:not(:disabled) { background:#4338CA; }
    .card-btn.danger { color:#EF4444; border-color:#FECACA; }
    .card-btn.danger:hover { background:#FEF2F2; border-color:#EF4444; }
    .card-btn:disabled { opacity:.55; cursor:not-allowed; }
    .toggle-list { border-top:1px solid #F1F5F9; }
    .toggle-row { display:flex; align-items:center; justify-content:space-between; padding:12px 0; border-bottom:1px solid #F8FAFC; gap:12px; }
    .toggle-label { font-size:13px; font-weight:500; color:#1E293B; }
    .toggle-desc { font-size:11.5px; color:#94A3B8; margin-top:1px; }
    .toggle-btn { width:42px; height:24px; border-radius:99px; background:#E2E8F0; border:none; cursor:pointer; position:relative; transition:background .2s; flex-shrink:0; }
    .toggle-btn.on { background:#4F46E5; }
    .toggle-btn::after { content:''; position:absolute; top:3px; left:3px; width:18px; height:18px; border-radius:50%; background:#fff; transition:transform .2s; box-shadow:0 1px 3px rgba(0,0,0,.15); }
    .toggle-btn.on::after { transform:translateX(18px); }
    .select-field { margin-top:14px; }
    .select-label { display:block; font-size:11px; font-weight:600; color:#94A3B8; text-transform:uppercase; letter-spacing:.06em; margin-bottom:5px; }
    .select-input { width:100%; padding:9px 12px; border:1.5px solid #E2E8F0; border-radius:9px; font-family:inherit; font-size:13px; color:#1E293B; outline:none; background:#fff; cursor:pointer; transition:border-color .15s; }
    .select-input:focus { border-color:#818CF8; }
    .plan-card { background:linear-gradient(135deg,#4F46E5,#9333EA); border-radius:12px; padding:18px; color:#fff; }
    .plan-badge { font-size:10px; font-weight:700; background:rgba(255,255,255,.2); display:inline-block; padding:2px 8px; border-radius:99px; margin-bottom:8px; letter-spacing:.08em; }
    .plan-name { font-size:20px; font-weight:700; margin-bottom:3px; }
    .plan-details { font-size:12px; opacity:.8; margin-bottom:12px; }
    .plan-features { display:flex; flex-direction:column; gap:4px; }
    .plan-feature { font-size:12px; opacity:.9; }
    .spinner { width:14px; height:14px; border:2px solid rgba(255,255,255,.4); border-top-color:#fff; border-radius:50%; animation:spin .7s linear infinite; }
    .spinner.sm { width:13px; height:13px; }
    @keyframes spin { to { transform:rotate(360deg) } }
    @media (max-width:860px) { .settings-grid { grid-template-columns:1fr; } }
  `]
})
export class SettingsComponent {
  gmailConnected = signal(false);
  connecting = signal(false);
  syncing = signal(false);
  responseTone = 'Professional';
  aiModel = 'Claude 3.5 Sonnet (Recommended)';

  tones = ['Professional', 'Friendly', 'Concise', 'Formal', 'Casual'];
  aiModels = ['Claude 3.5 Sonnet (Recommended)', 'GPT-4o', 'Gemini Pro 1.5', 'Mixtral 8x7B'];

  planFeatures = [
    'Unlimited AI email generation',
    'Smart categorization & priorities',
    'Up to 5 Gmail accounts',
    'Advanced analytics dashboard',
    'Priority support',
  ];

  gmailSettings: ToggleSetting[] = [
    { label: 'Auto Email Fetch', description: 'Fetch new emails every 5 minutes', enabled: true },
    { label: 'Smart Categorization', description: 'Auto-label emails with AI', enabled: true },
    { label: 'Priority Detection', description: 'Flag high-priority emails', enabled: false },
  ];

  aiSettings: ToggleSetting[] = [
    { label: 'Auto Summarize', description: 'Generate summaries automatically on open', enabled: true },
    { label: 'Smart Reply Suggestions', description: 'Show reply options inline in detail view', enabled: true },
    { label: 'Compose Assistance', description: 'Suggest improvements while composing', enabled: false },
  ];

  notifSettings: ToggleSetting[] = [
    { label: 'Desktop Notifications', description: 'Show browser push alerts', enabled: true },
    { label: 'Urgent Email Alerts', description: 'Instant alert for high priority emails', enabled: true },
    { label: 'Daily Digest', description: 'Receive 8am email summary every morning', enabled: false },
    { label: 'AI Activity Log', description: 'Get notified when AI processes emails', enabled: false },
  ];

  connectGmail() {
    this.connecting.set(true);
    setTimeout(() => {
      this.connecting.set(false);
      this.gmailConnected.set(true);
    }, 1800);
  }

  syncInbox() {
    this.syncing.set(true);
    setTimeout(() => this.syncing.set(false), 1500);
  }
}