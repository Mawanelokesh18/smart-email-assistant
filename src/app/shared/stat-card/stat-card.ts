import {
  Component, input, OnInit, signal,
  ChangeDetectionStrategy,
  Input
} from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-stat-card',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="stat-card" [class]="'stat-card--' + color()">
      <div class="stat-card__top">
        <div class="stat-card__icon">
          <span class="pi {{ icon() }}"></span>
        </div>
      </div>
      <div class="stat-card__value">{{ displayValue() }}</div>
      <div class="stat-card__label">{{ label() }}</div>
      @if (delta()) {
        <div class="stat-card__delta" [class.stat-card__delta--up]="deltaDir() === 'up'"
             [class.stat-card__delta--down]="deltaDir() === 'down'">
          <span class="pi {{ deltaDir() === 'up' ? 'pi-arrow-up-right' : 'pi-arrow-down-right' }}"></span>
          {{ delta() }}
        </div>
      }
    </div>
  `,
  styles: [`
    .stat-card {
      background: #fff;
      border: 1px solid var(--border);
      border-radius: 14px;
      padding: 20px;
      cursor: default;
      transition: transform .2s ease, box-shadow .2s ease;
    }
    .stat-card:hover {
      transform: translateY(-3px);
      box-shadow: 0 8px 24px rgba(0,0,0,.08);
    }
    .stat-card__top {
      display: flex;
      justify-content: flex-end;
      margin-bottom: 14px;
    }
    .stat-card__icon {
      width: 40px; height: 40px;
      border-radius: 11px;
      display: flex; align-items: center; justify-content: center;
      font-size: 17px;
    }
    .stat-card--indigo .stat-card__icon { background: #EEF2FF; color: #4F46E5; }
    .stat-card--red    .stat-card__icon { background: #FEF2F2; color: #EF4444; }
    .stat-card--blue   .stat-card__icon { background: #EFF6FF; color: #3B82F6; }
    .stat-card--purple .stat-card__icon { background: #F3E8FF; color: #9333EA; }

    .stat-card__value {
      font-size: 32px;
      font-weight: 700;
      color: var(--text);
      line-height: 1;
      font-variant-numeric: tabular-nums;
    }
    .stat-card__label {
      font-size: 13px;
      color: var(--muted);
      font-weight: 500;
      margin-top: 4px;
    }
    .stat-card__delta {
      display: inline-flex;
      align-items: center;
      gap: 3px;
      font-size: 11px;
      font-weight: 600;
      margin-top: 8px;
      padding: 2px 7px;
      border-radius: 99px;
    }
    .stat-card__delta--up   { background: #F0FDF4; color: #16A34A; }
    .stat-card__delta--down { background: #FEF2F2; color: #DC2626; }
    .stat-card__delta .pi   { font-size: 10px; }
  `]
})
export class StatCardComponent implements OnInit {
  label     = input<string>('');
  value     = input<number>(0);
  icon      = input<string>('pi-envelope');
  color     = input<string>('indigo');
  delta     = input<string>('');
  deltaDir  = input<'up' | 'down'>('up');

  displayValue = signal(0);

  @Input() deltaUp: boolean = false; 

  ngOnInit(): void {
    this.animateCounter();
  }

  private animateCounter(): void {
    const target   = this.value();
    const duration = 900;
    const step     = 16;
    const increment = target / (duration / step);
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        this.displayValue.set(target);
        clearInterval(timer);
      } else {
        this.displayValue.set(Math.floor(current));
      }
    }, step);
  }
}