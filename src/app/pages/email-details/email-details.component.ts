import { Component, inject, signal, computed, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { Email } from 'src/app/models/email';
import { EmailService } from 'src/app/services/email';
import { BadgeComponent } from 'src/app/shared/badge/badge';
import { trigger, transition, query, style, stagger, animate } from '@angular/animations';
import { ButtonModule } from 'primeng/button';

interface ReplyCard {
  text: string;
  copied: boolean;
}

@Component({
  selector: 'app-email-detail',
  standalone: true,
  imports: [CommonModule, RouterLink, ButtonModule, BadgeComponent],
  animations: [
    trigger('replyStagger', [
      transition(':enter', [
        query('.reply-card', [
          style({ opacity: 0, transform: 'translateX(16px)' }),
          stagger(120, [
            animate('350ms cubic-bezier(.4,0,.2,1)',
              style({ opacity: 1, transform: 'translateX(0)' }))
          ])
        ], { optional: true })
      ])
    ])
  ],
  template: `
    <div class="page-enter">
      <!-- Back -->
      <a routerLink="/inbox" class="back-link">
        <span class="pi pi-arrow-left"></span> Back to Inbox
      </a>

      @if (email(); as e) {
        <div class="detail-layout">

          <!-- Main Email -->
          <div class="email-main">
            <div class="email-meta">
              <h1 class="email-subject">{{ e.subject }}</h1>
              <div class="sender-row">
                <div class="sender-av">{{ e.sender[0] }}</div>
                <div class="sender-info">
                  <p class="sender-name">{{ e.sender }}</p>
                  <p class="sender-email">{{ e.senderEmail }}</p>
                </div>
                <div class="email-date">{{ e.date }}</div>
              </div>
              <div class="email-badges">
                <app-badge [label]="e.category" [variant]="catVariant(e.category)"></app-badge>
                <app-badge [label]="e.priority" [variant]="priVariant(e.priority)"></app-badge>
              </div>
            </div>

            <div class="email-body">
              {{ e.body }}
            </div>

            <div class="email-actions">
              <button class="action-btn action-btn--primary" (click)="reply()">
                <span class="pi pi-reply"></span> Reply
              </button>
              <button class="action-btn" (click)="forward()">
                <span class="pi pi-share-alt"></span> Forward
              </button>
              <button class="action-btn action-btn--danger">
                <span class="pi pi-trash"></span> Delete
              </button>
            </div>
          </div>

          <!-- AI Panel -->
          <aside class="ai-panel">
            <div class="ai-panel__header">
              <span class="ai-panel__icon">🤖</span>
              <div>
                <h3 class="ai-panel__title">AI Insights</h3>
                <span class="ai-badge">Powered by Claude</span>
              </div>
            </div>

            <div class="ai-section">
              <p class="ai-label">Category</p>
              <app-badge [label]="e.category" [variant]="catVariant(e.category)"></app-badge>
            </div>

            <div class="ai-section">
              <p class="ai-label">Priority</p>
              <app-badge [label]="e.priority" [variant]="priVariant(e.priority)"></app-badge>
            </div>

            <div class="ai-section">
              <p class="ai-label">AI Summary</p>
              <div class="ai-summary" [class.ai-summary--loading]="summaryLoading()">
                @if (summaryLoading()) {
                  <div class="loading-dots">
                    <span></span><span></span><span></span>
                  </div>
                } @else {
                  {{ summaryText() }}
                }
              </div>
            </div>

            <button class="panel-btn panel-btn--primary" (click)="generateSummary()" [disabled]="summaryLoading()">
              <span class="pi pi-sparkles"></span>
              {{ summaryLoading() ? 'Analyzing...' : 'Generate Summary' }}
            </button>

            <button class="panel-btn" (click)="generateReplies()" [disabled]="repliesLoading()">
              <span class="pi pi-comments"></span>
              {{ repliesLoading() ? 'Generating...' : 'Generate Smart Replies' }}
            </button>

            @if (showReplies() && replies().length > 0) {
              <div class="reply-section" @replyStagger>
                <p class="ai-label" style="margin-bottom:8px">Suggested Replies</p>
                @for (reply of replies(); track $index) {
                  <div class="reply-card">
                    <p class="reply-card__text">{{ reply.text }}</p>
                    <button class="copy-btn" (click)="copyReply(reply)">
                      <span class="pi {{ reply.copied ? 'pi-check' : 'pi-copy' }}"></span>
                      {{ reply.copied ? 'Copied!' : 'Copy' }}
                    </button>
                  </div>
                }
              </div>
            }
          </aside>
        </div>
      } @else {
        <div class="not-found">
          <span class="pi pi-inbox" style="font-size:40px;color:var(--lighter)"></span>
          <p>Email not found.</p>
          <a routerLink="/inbox" class="back-link">← Back to inbox</a>
        </div>
      }
    </div>
  `,
  styles: [`
    .back-link {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font-size: 13px;
      color: var(--muted);
      text-decoration: none;
      font-weight: 500;
      margin-bottom: 20px;
      padding: 6px 12px;
      border-radius: 8px;
      border: 1px solid var(--border);
      background: #fff;
      cursor: pointer;
      transition: all .15s;
    }
    .back-link:hover { color: var(--indigo); border-color: var(--indigo-mid); }

    .detail-layout {
      display: grid;
      grid-template-columns: 1fr 290px;
      gap: 18px;
      align-items: start;
    }
    @media (max-width: 860px) {
      .detail-layout { grid-template-columns: 1fr; }
    }

    .email-main {
      background: #fff;
      border: 1px solid var(--border);
      border-radius: 14px;
      padding: 28px;
    }
    .email-meta { padding-bottom: 20px; border-bottom: 1px solid var(--border); margin-bottom: 24px; }
    .email-subject { font-size: 20px; font-weight: 700; margin: 0 0 16px; line-height: 1.3; }
    .sender-row {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 12px;
    }
    .sender-av {
      width: 38px; height: 38px;
      border-radius: 50%;
      background: var(--indigo-light);
      color: var(--indigo);
      display: flex; align-items: center; justify-content: center;
      font-size: 14px; font-weight: 700;
      flex-shrink: 0;
    }
    .sender-info { flex: 1; }
    .sender-name  { font-size: 14px; font-weight: 600; margin: 0; }
    .sender-email { font-size: 12px; color: var(--muted); margin: 0; }
    .email-date   { font-size: 12px; color: var(--lighter); margin-left: auto; white-space: nowrap; }
    .email-badges { display: flex; gap: 8px; flex-wrap: wrap; }

    .email-body {
      font-size: 14.5px;
      line-height: 1.9;
      color: #374151;
      white-space: pre-line;
      margin-bottom: 28px;
    }

    .email-actions { display: flex; gap: 8px; flex-wrap: wrap; }
    .action-btn {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 9px 18px;
      border-radius: 9px;
      border: 1.5px solid var(--border);
      background: #fff;
      font-family: 'DM Sans', sans-serif;
      font-size: 13px;
      font-weight: 500;
      cursor: pointer;
      color: var(--text);
      transition: all .18s;
    }
    .action-btn:hover { border-color: var(--indigo-mid); color: var(--indigo); background: var(--indigo-light); }
    .action-btn--primary { background: var(--indigo); color: #fff; border-color: var(--indigo); }
    .action-btn--primary:hover { background: #4338CA; border-color: #4338CA; color: #fff; }
    .action-btn--danger:hover { border-color: var(--red); color: var(--red); background: #FEF2F2; }

    .ai-panel {
      background: #fff;
      border: 1px solid var(--border);
      border-radius: 14px;
      padding: 20px;
      position: sticky;
      top: 76px;
    }
    .ai-panel__header {
      display: flex;
      align-items: center;
      gap: 10px;
      margin-bottom: 16px;
      padding-bottom: 14px;
      border-bottom: 1px solid var(--border);
    }
    .ai-panel__icon { font-size: 22px; }
    .ai-panel__title { font-size: 14px; font-weight: 600; margin: 0; }
    .ai-badge {
      font-size: 10px;
      background: linear-gradient(135deg, #4F46E5, #9333EA);
      color: #fff;
      padding: 2px 7px;
      border-radius: 99px;
      font-weight: 600;
    }

    .ai-section { margin-bottom: 14px; }
    .ai-label {
      font-size: 10px;
      font-weight: 700;
      color: var(--lighter);
      text-transform: uppercase;
      letter-spacing: .08em;
      margin: 0 0 6px;
    }
    .ai-summary {
      font-size: 13px;
      color: var(--text);
      line-height: 1.7;
      background: #F8FAFC;
      border-radius: 9px;
      padding: 10px 12px;
      min-height: 64px;
      display: flex;
      align-items: center;
    }
    .ai-summary--loading { justify-content: center; }

    .loading-dots { display: flex; gap: 5px; }
    .loading-dots span {
      width: 7px; height: 7px;
      border-radius: 50%;
      background: var(--indigo-mid);
      animation: bounce .9s infinite;
    }
    .loading-dots span:nth-child(2) { animation-delay: .15s; }
    .loading-dots span:nth-child(3) { animation-delay: .30s; }
    @keyframes bounce {
      0%,60%,100% { transform: translateY(0); }
      30%          { transform: translateY(-7px); }
    }

    .panel-btn {
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 7px;
      padding: 9px;
      border-radius: 9px;
      border: 1.5px solid var(--border);
      background: #fff;
      font-family: 'DM Sans', sans-serif;
      font-size: 13px;
      font-weight: 500;
      cursor: pointer;
      color: var(--text);
      margin-top: 8px;
      transition: all .18s;
    }
    .panel-btn:hover:not(:disabled) { border-color: var(--indigo-mid); color: var(--indigo); background: var(--indigo-light); }
    .panel-btn--primary { background: var(--indigo); color: #fff; border-color: var(--indigo); }
    .panel-btn--primary:hover:not(:disabled) { background: #4338CA; }
    .panel-btn:disabled { opacity: .6; cursor: not-allowed; }

    .reply-section { margin-top: 14px; }
    .reply-card {
      background: #F8FAFC;
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 12px;
      margin-bottom: 8px;
      transition: box-shadow .18s;
    }
    .reply-card:hover { box-shadow: 0 2px 8px rgba(79,70,229,.1); border-color: var(--indigo-mid); }
    .reply-card__text { font-size: 12.5px; color: var(--text); line-height: 1.6; margin: 0 0 8px; }
    .copy-btn {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      font-size: 11px;
      font-family: 'DM Sans', sans-serif;
      padding: 3px 9px;
      border-radius: 6px;
      border: 1px solid var(--border);
      background: #fff;
      cursor: pointer;
      color: var(--muted);
      transition: all .15s;
    }
    .copy-btn:hover { color: var(--indigo); border-color: var(--indigo-mid); }

    .not-found {
      text-align: center;
      padding: 60px;
      color: var(--muted);
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 12px;
    }
  `]
})
export class EmailDetailComponent implements OnInit {
  private route        = inject(ActivatedRoute);
  private emailService = inject(EmailService);

  email          = signal<Email | undefined>(undefined);
  summaryText    = signal('Click "Generate Summary" to get an AI-powered summary.');
  summaryLoading = signal(false);
  repliesLoading = signal(false);
  showReplies    = signal(false);
  replies        = signal<ReplyCard[]>([]);

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.email.set(this.emailService.getById(id));
    this.emailService.markRead(id);
  }

  catVariant(cat: string): any {
    return { Work: 'blue', Promotions: 'purple', Personal: 'green' }[cat] ?? 'gray';
  }

  priVariant(pri: string): any {
    return { High: 'red', Medium: 'orange', Low: 'gray' }[pri] ?? 'gray';
  }

  generateSummary(): void {
    this.summaryLoading.set(true);
    setTimeout(() => {
      this.summaryLoading.set(false);
      const e = this.email();
      if (!e) return;
      const summaries: Record<string, string> = {
        Work: `This work email requires timely action. The sender is requesting sign-off or a response regarding an important business matter. High priority — respond within 24 hours.`,
        Promotions: `Promotional email from ${e.sender} offering a deal or update. Low priority — can be archived or reviewed later.`,
        Personal: `Personal message from ${e.sender}. Friendly tone, no urgent action required. Consider replying when convenient.`,
      };
      this.summaryText.set(summaries[e.category] ?? 'AI analysis complete. Please review the email details above.');
    }, 1200);
  }

  generateReplies(): void {
    this.repliesLoading.set(true);
    this.showReplies.set(false);
    setTimeout(() => {
      this.repliesLoading.set(false);
      this.replies.set([
        { text: `Thanks for reaching out! I'll review this and get back to you by end of day. Let me know if you need anything urgent in the meantime.`, copied: false },
        { text: `Got it — noted. I'll take a look at the details and follow up with my thoughts shortly. Thanks for the heads up!`, copied: false },
        { text: `Appreciate you sending this over. I'll make sure to prioritize it and circle back within 24 hours with a clear response.`, copied: false },
      ]);
      this.showReplies.set(true);
    }, 1400);
  }

  copyReply(reply: ReplyCard): void {
    navigator.clipboard?.writeText(reply.text);
    reply.copied = true;
    setTimeout(() => { reply.copied = false; }, 2000);
  }

  reply():   void { /* would open compose with reply */ }
  forward(): void { /* would open compose with forward */ }
}