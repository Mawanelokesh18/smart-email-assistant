import { Component, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { EmailCategory } from 'src/app/models/email';
import { EmailService } from 'src/app/services/email';
import { BadgeComponent } from 'src/app/shared/badge/badge';
import { FormsModule } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { TableModule } from 'primeng/table';

type FilterCategory = 'All' | EmailCategory;

@Component({
  selector: 'app-inbox',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule, TableModule, InputTextModule, BadgeComponent],
  template: `
    <div class="page-enter">
      <div class="page-header">
        <h1 class="page-title">Inbox</h1>
        <p class="page-sub">{{ unreadCount() }} unread — AI has categorized and prioritized your emails</p>
      </div>

      <!-- Controls -->
      <div class="inbox-controls">
        <div class="search-wrap">
          <span class="pi pi-search search-wrap__icon"></span>
          <input
            pInputText
            type="text"
            [(ngModel)]="searchQuery"
            (ngModelChange)="onSearch()"
            placeholder="Filter by sender, subject..."
            class="search-wrap__input" />
        </div>

        <div class="filter-tabs">
          @for (cat of categories; track cat) {
            <button
              class="filter-tab"
              [class.filter-tab--active]="activeFilter() === cat"
              (click)="setFilter(cat)">
              {{ cat }}
              @if (cat !== 'All') {
                <span class="filter-count">{{ getCatCount(cat) }}</span>
              }
            </button>
          }
        </div>
      </div>

      <!-- Table -->
      <div class="table-wrap">
        <p-table
          [value]="filteredEmails()"
          [paginator]="true"
          [rows]="8"
          [rowsPerPageOptions]="[8, 15, 25]"
          [rowHover]="true"
          styleClass="inbox-table"
          [tableStyle]="{'min-width': '600px'}">

          <ng-template pTemplate="header">
            <tr>
              <th style="width:36px"></th>
              <th>Sender</th>
              <th>Subject</th>
              <th>Category</th>
              <th>Priority</th>
              <th>Date</th>
            </tr>
          </ng-template>

          <ng-template pTemplate="body" let-email>
            <tr [routerLink]="['/inbox', email.id]" [class.unread-row]="!email.read">
              <td>
                <span class="read-dot" [class.read-dot--unread]="!email.read"></span>
              </td>
              <td>
                <div class="sender-cell">
                  <div class="sender-av">{{ email.sender[0] }}</div>
                  <div>
                    <div class="sender-name">{{ email.sender }}</div>
                    <div class="sender-email">{{ email.senderEmail }}</div>
                  </div>
                </div>
              </td>
              <td class="subject-cell">{{ email.subject }}</td>
              <td>
                <app-badge
                  [label]="email.category"
                  [variant]="catVariant(email.category)">
                </app-badge>
              </td>
              <td>
                <app-badge
                  [label]="email.priority"
                  [variant]="priVariant(email.priority)"
                  [icon]="email.priority === 'High' ? 'pi-exclamation-circle' : ''">
                </app-badge>
              </td>
              <td class="date-cell">{{ email.date }}</td>
            </tr>
          </ng-template>

          <ng-template pTemplate="emptymessage">
            <tr>
              <td colspan="6" class="empty-state">
                <span class="pi pi-inbox empty-state__icon"></span>
                <p>No emails match your filter</p>
              </td>
            </tr>
          </ng-template>
        </p-table>
      </div>
    </div>
  `,
  styles: [`
    .page-header  { margin-bottom: 20px; }
    .page-title   { font-size: 22px; font-weight: 700; margin: 0; }
    .page-sub     { font-size: 13px; color: var(--muted); margin: 4px 0 0; }

    .inbox-controls {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 16px;
      flex-wrap: wrap;
    }
    .search-wrap {
      position: relative;
      width: 280px;
      flex-shrink: 0;
    }
    .search-wrap__icon {
      position: absolute;
      left: 11px; top: 50%;
      transform: translateY(-50%);
      color: var(--lighter);
      font-size: 13px;
      pointer-events: none;
    }
    .search-wrap__input {
      padding-left: 34px !important;
      width: 100%;
      height: 38px;
    }
    .filter-tabs {
      display: flex;
      gap: 6px;
      flex-wrap: wrap;
    }
    .filter-tab {
      display: flex;
      align-items: center;
      gap: 5px;
      padding: 6px 14px;
      border-radius: 8px;
      border: 1px solid var(--border);
      background: #fff;
      font-size: 12px;
      font-weight: 500;
      cursor: pointer;
      color: var(--muted);
      font-family: 'DM Sans', sans-serif;
      transition: all .15s;
    }
    .filter-tab:hover { background: #F1F5F9; color: var(--text); }
    .filter-tab--active {
      background: var(--indigo-light) !important;
      color: var(--indigo) !important;
      border-color: var(--indigo-mid) !important;
    }
    .filter-count {
      background: rgba(79,70,229,.15);
      color: var(--indigo);
      font-size: 10px;
      padding: 0 5px;
      border-radius: 99px;
      font-weight: 700;
    }

    .table-wrap {
      background: #fff;
      border: 1px solid var(--border);
      border-radius: 14px;
      overflow: hidden;
    }

    .unread-row td { font-weight: 600 !important; }

    .read-dot {
      width: 8px; height: 8px;
      border-radius: 50%;
      display: inline-block;
      background: transparent;
    }
    .read-dot--unread { background: var(--indigo); }

    .sender-cell {
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .sender-av {
      width: 32px; height: 32px;
      border-radius: 50%;
      background: var(--indigo-light);
      color: var(--indigo);
      display: flex; align-items: center; justify-content: center;
      font-size: 12px; font-weight: 700;
      flex-shrink: 0;
    }
    .sender-name  { font-size: 13px; font-weight: 500; }
    .sender-email { font-size: 11px; color: var(--muted); }
    .subject-cell {
      max-width: 220px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .date-cell { color: var(--muted); font-size: 12px; white-space: nowrap; }

    .empty-state {
      text-align: center;
      padding: 48px !important;
      color: var(--muted);
    }
    .empty-state__icon {
      font-size: 32px;
      display: block;
      margin-bottom: 10px;
      color: var(--lighter);
    }
  `]
})
export class InboxComponent {
  private emailService = inject(EmailService);

  searchQuery  = '';
  activeFilter = signal<FilterCategory>('All');

  categories: FilterCategory[] = ['All', 'Work', 'Promotions', 'Personal'];

  filteredEmails = computed(() => {
    const q   = this.searchQuery.toLowerCase();
    const cat = this.activeFilter();
    return this.emailService.emails().filter(e => {
      const matchCat = cat === 'All' || e.category === cat;
      const matchQ   = !q ||
        e.sender.toLowerCase().includes(q) ||
        e.subject.toLowerCase().includes(q) ||
        e.senderEmail.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  });

  unreadCount = computed(() =>
    this.emailService.emails().filter(e => !e.read).length
  );

  setFilter(cat: FilterCategory): void { this.activeFilter.set(cat); }
  onSearch(): void { /* reactive via computed */ }

  getCatCount(cat: FilterCategory): number {
    return this.emailService.emails().filter(e => e.category === cat).length;
  }

  catVariant(cat: string): any {
    return { Work: 'blue', Promotions: 'purple', Personal: 'green' }[cat] ?? 'gray';
  }

  priVariant(pri: string): any {
    return { High: 'red', Medium: 'orange', Low: 'gray' }[pri] ?? 'gray';
  }
}