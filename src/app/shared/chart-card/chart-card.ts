import { Component, input, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-chart-card',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="chart-card">
      <div class="chart-card__header">
        <div>
          <h3 class="chart-card__title">{{ title() }}</h3>
          @if (subtitle()) {
            <p class="chart-card__subtitle">{{ subtitle() }}</p>
          }
        </div>
        <ng-content select="[slot=action]"></ng-content>
      </div>
      <ng-content select="[slot=legend]"></ng-content>
      <div class="chart-card__body">
        <ng-content></ng-content>
      </div>
    </div>
  `,
  styles: [`
    .chart-card {
      background: #fff;
      border: 1px solid var(--border);
      border-radius: 14px;
      padding: 20px;
      transition: box-shadow .2s;
    }
    .chart-card:hover {
      box-shadow: 0 4px 16px rgba(0,0,0,.06);
    }
    .chart-card__header {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      margin-bottom: 14px;
    }
    .chart-card__title {
      font-size: 14px;
      font-weight: 600;
      color: var(--text);
      margin: 0;
    }
    .chart-card__subtitle {
      font-size: 12px;
      color: var(--muted);
      margin: 3px 0 0;
    }
    .chart-card__body {
      position: relative;
    }
  `]
})
export class ChartCardComponent {
  title    = input<string>('');
  subtitle = input<string>('');
}