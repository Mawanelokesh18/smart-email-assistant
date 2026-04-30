import {
  Component, OnInit, AfterViewInit,
  ElementRef, ViewChild, inject
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { EmailService } from 'src/app/services/email';
import { ChartCardComponent } from 'src/app/shared/chart-card/chart-card';
import { StatCardComponent } from 'src/app/shared/stat-card/stat-card';
import { ChartModule } from 'primeng/chart';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, ChartModule, StatCardComponent, ChartCardComponent],
  template: `
    <div class="page-enter">
      <!-- Header -->
      <div class="page-header">
        <h1 class="page-header__title">Good morning, Alex 👋</h1>
        <p class="page-header__sub">Here's what's happening with your inbox today.</p>
      </div>

      <!-- Stat Cards -->
      <div class="stats-grid">
        <app-stat-card
          label="Total Emails"
          [value]="stats.total"
          icon="pi-envelope"
          color="indigo"
          delta="+8% vs last week"
          deltaDir="up">
        </app-stat-card>
        <app-stat-card
          label="Urgent Emails"
          [value]="stats.urgent"
          icon="pi-exclamation-triangle"
          color="red"
          delta="Needs attention"
          deltaDir="down">
        </app-stat-card>
        <app-stat-card
          label="Work Emails"
          [value]="stats.work"
          icon="pi-briefcase"
          color="blue"
          delta="+3% this week"
          deltaDir="up">
        </app-stat-card>
        <app-stat-card
          label="Promotions"
          [value]="stats.promotions"
          icon="pi-tag"
          color="purple"
          delta="+22 new"
          deltaDir="up">
        </app-stat-card>
      </div>

      <!-- Charts -->
      <div class="charts-grid">
        <app-chart-card title="Category Distribution" subtitle="Email breakdown by type">
          <div slot="legend" class="legend">
            <span class="legend-item"><span class="legend-dot" style="background:#4F46E5"></span>Work 42%</span>
            <span class="legend-item"><span class="legend-dot" style="background:#9333EA"></span>Promotions 31%</span>
            <span class="legend-item"><span class="legend-dot" style="background:#22C55E"></span>Personal 27%</span>
          </div>
          <p-chart type="doughnut" [data]="pieData" [options]="pieOptions" height="200px"></p-chart>
        </app-chart-card>

        <app-chart-card title="Priority Distribution" subtitle="Email volume by priority level">
          <div slot="legend" class="legend">
            <span class="legend-item"><span class="legend-dot" style="background:#EF4444"></span>High</span>
            <span class="legend-item"><span class="legend-dot" style="background:#F97316"></span>Medium</span>
            <span class="legend-item"><span class="legend-dot" style="background:#94A3B8"></span>Low</span>
          </div>
          <p-chart type="bar" [data]="barData" [options]="barOptions" height="200px"></p-chart>
        </app-chart-card>
      </div>

      <!-- Recent Inbox Preview -->
      <div class="recent-card">
        <div class="recent-header">
          <h3 class="recent-title">Recent Emails</h3>
          <a routerLink="/inbox" class="view-all">View all <span class="pi pi-arrow-right"></span></a>
        </div>
        <div class="recent-list">
          @for (email of recentEmails; track email.id) {
            <a [routerLink]="['/inbox', email.id]" class="recent-item" [class.recent-item--unread]="!email.read">
              <div class="recent-item__avatar">{{ email.sender[0] }}</div>
              <div class="recent-item__info">
                <div class="recent-item__sender">{{ email.sender }}</div>
                <div class="recent-item__subject">{{ email.subject }}</div>
              </div>
              <div class="recent-item__meta">
                <span class="recent-item__date">{{ email.date }}</span>
                <span class="pri-dot" [style.background]="priColor(email.priority)"></span>
              </div>
            </a>
          }
        </div>
      </div>
    </div>
  `,
  styles: [`
    .page-header { margin-bottom: 24px; }
    .page-header__title { font-size: 22px; font-weight: 700; margin: 0; }
    .page-header__sub { font-size: 13px; color: var(--muted); margin: 4px 0 0; }

    .stats-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 14px;
      margin-bottom: 20px;
    }
    @media (max-width: 900px)  { .stats-grid { grid-template-columns: repeat(2, 1fr); } }
    @media (max-width: 500px)  { .stats-grid { grid-template-columns: 1fr; } }

    .charts-grid {
      display: grid;
      grid-template-columns: 1fr 1.4fr;
      gap: 14px;
      margin-bottom: 20px;
    }
    @media (max-width: 860px)  { .charts-grid { grid-template-columns: 1fr; } }

    .legend {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
      margin-bottom: 12px;
    }
    .legend-item {
      display: flex;
      align-items: center;
      gap: 5px;
      font-size: 11px;
      color: var(--muted);
    }
    .legend-dot {
      width: 10px; height: 10px;
      border-radius: 2px;
      display: inline-block;
    }

    .recent-card {
      background: #fff;
      border: 1px solid var(--border);
      border-radius: 14px;
      padding: 20px;
    }
    .recent-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 14px;
    }
    .recent-title {
      font-size: 14px;
      font-weight: 600;
      margin: 0;
    }
    .view-all {
      font-size: 12px;
      color: var(--indigo);
      text-decoration: none;
      font-weight: 500;
      display: flex;
      align-items: center;
      gap: 4px;
      transition: gap .15s;
    }
    .view-all:hover { gap: 7px; }
    .view-all .pi { font-size: 11px; }

    .recent-list { display: flex; flex-direction: column; }
    .recent-item {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 11px 0;
      border-bottom: 1px solid var(--border);
      text-decoration: none;
      color: inherit;
      transition: background .12s;
      border-radius: 8px;
      padding-left: 8px;
      padding-right: 8px;
      margin: 0 -8px;
    }
    .recent-item:last-child { border-bottom: none; }
    .recent-item:hover { background: #F8FAFF; }
    .recent-item__avatar {
      width: 34px; height: 34px;
      border-radius: 50%;
      background: var(--indigo-light);
      color: var(--indigo);
      display: flex; align-items: center; justify-content: center;
      font-size: 13px; font-weight: 600;
      flex-shrink: 0;
    }
    .recent-item--unread .recent-item__avatar {
      background: var(--indigo);
      color: #fff;
    }
    .recent-item__info { flex: 1; min-width: 0; }
    .recent-item__sender {
      font-size: 13px;
      font-weight: 500;
      color: var(--text);
    }
    .recent-item--unread .recent-item__sender { font-weight: 600; }
    .recent-item__subject {
      font-size: 12px;
      color: var(--muted);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .recent-item__meta {
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      gap: 5px;
    }
    .recent-item__date { font-size: 11px; color: var(--lighter); }
    .pri-dot {
      width: 7px; height: 7px;
      border-radius: 50%;
    }
  `]
})
export class DashboardComponent {
  private emailService = inject(EmailService);
  stats = this.emailService.stats;

  recentEmails = this.emailService.emails().slice(0, 5);

  priColor(p: string): string {
    return p === 'High' ? '#EF4444' : p === 'Medium' ? '#F97316' : '#94A3B8';
  }

  pieData = {
    labels: ['Work', 'Promotions', 'Personal'],
    datasets: [{
      data: [42, 31, 27],
      backgroundColor: ['#4F46E5', '#9333EA', '#22C55E'],
      borderWidth: 0,
      hoverOffset: 6
    }]
  };

  pieOptions = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '65%',
    plugins: { legend: { display: false } },
    animation: { duration: 900, easing: 'easeOutQuart' }
  };

  barData = {
    labels: ['High', 'Medium', 'Low'],
    datasets: [{
      label: 'Emails',
      data: [34, 89, 52],
      backgroundColor: ['#EF4444', '#F97316', '#94A3B8'],
      borderRadius: 6,
      borderSkipped: false
    }]
  };

  barOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      x: { grid: { display: false }, ticks: { color: '#94A3B8', font: { size: 12 } } },
      y: { grid: { color: '#F1F5F9' }, ticks: { color: '#94A3B8', font: { size: 11 } } }
    },
    animation: { duration: 900 }
  };
}