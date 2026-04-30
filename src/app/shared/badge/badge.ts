import { Component, input, computed, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';

type BadgeVariant = 'blue' | 'purple' | 'green' | 'red' | 'orange' | 'gray' | 'indigo';

@Component({
  selector: 'app-badge',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <span class="badge" [ngClass]="'badge--' + variant()">
      @if (icon()) {
        <span class="pi {{ icon() }} badge__icon"></span>
      }
      {{ label() }}
    </span>
  `,
  styles: [`
    .badge {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 2px 9px;
      border-radius: 99px;
      font-size: 11px;
      font-weight: 600;
      white-space: nowrap;
    }
    .badge__icon { font-size: 10px; }
    .badge--blue   { background: #EFF6FF; color: #2563EB; }
    .badge--purple { background: #F3E8FF; color: #7C3AED; }
    .badge--green  { background: #F0FDF4; color: #16A34A; }
    .badge--red    { background: #FEF2F2; color: #DC2626; }
    .badge--orange { background: #FFF7ED; color: #EA580C; }
    .badge--gray   { background: #F1F5F9; color: #64748B; }
    .badge--indigo { background: #EEF2FF; color: #4F46E5; }
  `]
})
export class BadgeComponent {
  label   = input<string>('');
  variant = input<BadgeVariant>('gray');
  icon    = input<string>('');
}