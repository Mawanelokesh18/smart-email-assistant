import { Component, AfterViewInit, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Chart, registerables } from 'chart.js';
import { ChartCardComponent } from 'src/app/shared/chart-card/chart-card';
import { StatCardComponent } from 'src/app/shared/stat-card/stat-card';

Chart.register(...registerables);

@Component({
  selector: 'app-analytics',
  standalone: true,
  imports: [CommonModule, StatCardComponent, ChartCardComponent],
  template: `
    <div class="analytics-page">
      <div class="page-header">
        <h1 class="page-title">Analytics</h1>
        <p class="page-sub">Insights into your email patterns and AI usage over time.</p>
      </div>

      <div class="stats-grid">
        <app-stat-card label="Avg. Response Time" [value]="0" icon="pi-clock"
          iconBg="#EFF6FF" iconColor="#3B82F6" delta="18% faster this week" [deltaUp]="true" />
        <app-stat-card label="Read Rate" [value]="87" icon="pi-eye"
          iconBg="#F0FDF4" iconColor="#16A34A" delta="+5% this month" [deltaUp]="true" />
        <app-stat-card label="Emails Sent" [value]="143" icon="pi-send"
          iconBg="#EEF2FF" iconColor="#4F46E5" delta="+12 vs last week" [deltaUp]="true" />
        <app-stat-card label="AI Summaries" [value]="67" icon="pi-sparkles"
          iconBg="#F3E8FF" iconColor="#9333EA" delta="Saved ~4.2 hours" [deltaUp]="true" />
      </div>

      <app-chart-card title="Weekly Email Volume" subtitle="Total emails received and sent per day this week" class="full-card">
        <div class="legend">
          <span class="legend-item"><span class="dot" style="background:#4F46E5"></span>Received</span>
          <span class="legend-item"><span class="dot dot-dashed" style="border-color:#9333EA"></span>Sent</span>
        </div>
        <div class="chart-wrap-tall"><canvas #lineChart></canvas></div>
      </app-chart-card>

      <div class="two-col">
        <app-chart-card title="Category Breakdown" subtitle="Distribution by email type">
          <div class="legend">
            <span class="legend-item"><span class="dot" style="background:#4F46E5"></span>Work 42%</span>
            <span class="legend-item"><span class="dot" style="background:#9333EA"></span>Promos 31%</span>
            <span class="legend-item"><span class="dot" style="background:#22C55E"></span>Personal 27%</span>
          </div>
          <div class="chart-wrap"><canvas #pieChart></canvas></div>
        </app-chart-card>

        <app-chart-card title="Urgent Email Trend" subtitle="High priority emails by weekday">
          <div class="legend">
            <span class="legend-item"><span class="dot" style="background:#EF4444"></span>Urgent</span>
          </div>
          <div class="chart-wrap"><canvas #urgentBar></canvas></div>
        </app-chart-card>
      </div>
    </div>
  `,
  styles: [`
    .analytics-page { animation: fadeUp 0.3s ease; }
    @keyframes fadeUp { from { opacity:0; transform:translateY(10px) } to { opacity:1; transform:translateY(0) } }
    .page-header { margin-bottom: 24px; }
    .page-title { font-size: 22px; font-weight: 700; color: #1E293B; }
    .page-sub { font-size: 13px; color: #64748B; margin-top: 3px; }
    .stats-grid { display:grid; grid-template-columns:repeat(4,1fr); gap:14px; margin-bottom:18px; }
    .full-card { display:block; margin-bottom:18px; }
    .two-col { display:grid; grid-template-columns:1fr 1fr; gap:14px; }
    .legend { display:flex; flex-wrap:wrap; gap:12px; margin-bottom:14px; }
    .legend-item { display:flex; align-items:center; gap:5px; font-size:11px; color:#64748B; font-weight:500; }
    .dot { width:10px; height:10px; border-radius:2px; display:inline-block; }
    .dot-dashed { width:14px; height:0; border-top:2.5px dashed; display:inline-block; border-radius:0; background:transparent; }
    .chart-wrap { position:relative; height:200px; }
    .chart-wrap-tall { position:relative; height:240px; }
    @media (max-width:1024px) { .stats-grid { grid-template-columns:repeat(2,1fr); } .two-col { grid-template-columns:1fr; } }
    @media (max-width:600px) { .stats-grid { grid-template-columns:1fr; } }
  `]
})
export class AnalyticsComponent implements AfterViewInit {
  @ViewChild('lineChart') lineRef!: ElementRef<HTMLCanvasElement>;
  @ViewChild('pieChart') pieRef!: ElementRef<HTMLCanvasElement>;
  @ViewChild('urgentBar') urgentRef!: ElementRef<HTMLCanvasElement>;

  ngAfterViewInit() {
    setTimeout(() => {
      this.renderLine();
      this.renderPie();
      this.renderUrgent();
    }, 100);
  }

  private renderLine() {
    new Chart(this.lineRef.nativeElement, {
      type: 'line',
      data: {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        datasets: [
          { label: 'Received', data: [28, 42, 35, 51, 38, 14, 19], borderColor: '#4F46E5', backgroundColor: 'rgba(79,70,229,.08)', tension: .4, fill: true, pointBackgroundColor: '#4F46E5', pointRadius: 5, pointHoverRadius: 7 },
          { label: 'Sent', data: [12, 18, 22, 19, 31, 8, 11], borderColor: '#9333EA', backgroundColor: 'transparent', borderDash: [5, 4], tension: .4, pointBackgroundColor: '#9333EA', pointRadius: 4, pointHoverRadius: 6 }
        ]
      },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { x: { grid: { display: false }, ticks: { color: '#94A3B8', font: { size: 12 } } }, y: { grid: { color: '#F1F5F9' }, ticks: { color: '#94A3B8', font: { size: 11 } } } }, animation: { duration: 1100 } }
    });
  }

  private renderPie() {
    new Chart(this.pieRef.nativeElement, {
      type: 'doughnut',
      data: { labels: ['Work', 'Promotions', 'Personal'], datasets: [{ data: [42, 31, 27], backgroundColor: ['#4F46E5', '#9333EA', '#22C55E'], borderWidth: 0, hoverOffset: 8 }] },
      options: { responsive: true, maintainAspectRatio: false, cutout: '64%', plugins: { legend: { display: false } }, animation: { duration: 1000 } }
    });
  }

  private renderUrgent() {
    new Chart(this.urgentRef.nativeElement, {
      type: 'bar',
      data: { labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'], datasets: [{ label: 'Urgent', data: [5, 8, 3, 11, 7], backgroundColor: 'rgba(239,68,68,.85)', borderRadius: 6, borderSkipped: false }] },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { x: { grid: { display: false }, ticks: { color: '#94A3B8', font: { size: 12 } } }, y: { grid: { color: '#F1F5F9' }, ticks: { color: '#94A3B8', font: { size: 11 }, stepSize: 3 } } }, animation: { duration: 1000 } }
    });
  }
}