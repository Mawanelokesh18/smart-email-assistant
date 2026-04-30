import { Component, signal, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { trigger, state, style, animate, transition } from '@angular/animations';

interface NavItem {
  label: string;
  icon: string;
  route: string;
  badge?: number;
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  animations: [
    trigger('sidebarSlide', [
      state('open',   style({ transform: 'translateX(0)' })),
      state('closed', style({ transform: 'translateX(-100%)' })),
      transition('open <=> closed', animate('300ms cubic-bezier(.4,0,.2,1)')),
    ])
  ],
  template: `
    <aside
      class="sidebar"
      [class.sidebar--open]="isOpen()"
      [@sidebarSlide]="isMobile() ? (isOpen() ? 'open' : 'closed') : 'open'">

      <!-- Brand -->
      <div class="sidebar__brand">
        <div class="brand">
          <div class="brand__icon">✉</div>
          <div class="brand__text">
            <span class="brand__name">SmartMail</span>
            <span class="brand__tag">AI Assistant</span>
          </div>
        </div>
      </div>

      <!-- Navigation -->
      <nav class="sidebar__nav">
        <p class="sidebar__section-label">Main</p>

        @for (item of mainNav; track item.route) {
          <a
            class="nav-item"
            [routerLink]="item.route"
            routerLinkActive="nav-item--active"
            (click)="onNavClick()">
            <span class="nav-item__icon pi {{ item.icon }}"></span>
            <span class="nav-item__label">{{ item.label }}</span>
            @if (item.badge) {
              <span class="nav-item__badge">{{ item.badge }}</span>
            }
          </a>
        }

        <p class="sidebar__section-label sidebar__section-label--spaced">Tools</p>

        @for (item of toolsNav; track item.route) {
          <a
            class="nav-item"
            [routerLink]="item.route"
            routerLinkActive="nav-item--active"
            (click)="onNavClick()">
            <span class="nav-item__icon pi {{ item.icon }}"></span>
            <span class="nav-item__label">{{ item.label }}</span>
          </a>
        }
      </nav>

      <!-- User -->
      <div class="sidebar__footer">
        <div class="user-chip">
          <div class="avatar">AJ</div>
          <div class="user-chip__info">
            <p class="user-chip__name">Alex Johnson</p>
            <p class="user-chip__email">alex&#64;company.io</p>
          </div>
          <span class="pi pi-ellipsis-v user-chip__more"></span>
        </div>
      </div>
    </aside>
  `,
  styles: [`
    .sidebar {
      width: 260px;
      min-width: 260px;
      background: #fff;
      border-right: 1px solid var(--border);
      display: flex;
      flex-direction: column;
      height: 100vh;
      transition: box-shadow .3s;
      flex-shrink: 0;
    }
    @media (max-width: 768px) {
      .sidebar {
        position: fixed;
        left: 0; top: 0;
        z-index: 100;
        box-shadow: 4px 0 20px rgba(0,0,0,.12);
      }
    }
    .sidebar__brand {
      padding: 20px 20px 16px;
      border-bottom: 1px solid var(--border);
    }
    .brand {
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .brand__icon {
      width: 36px; height: 36px;
      background: linear-gradient(135deg, #4F46E5, #9333EA);
      border-radius: 10px;
      display: flex; align-items: center; justify-content: center;
      color: #fff; font-size: 17px;
      flex-shrink: 0;
    }
    .brand__name {
      display: block;
      font-weight: 600; font-size: 15px; color: var(--text);
    }
    .brand__tag {
      display: inline-block;
      font-size: 10px; font-weight: 500;
      background: var(--indigo-light); color: var(--indigo);
      padding: 1px 7px; border-radius: 99px;
      margin-top: 1px;
    }
    .sidebar__nav {
      padding: 12px 10px;
      flex: 1;
      overflow-y: auto;
    }
    .sidebar__section-label {
      font-size: 10px; font-weight: 600;
      color: var(--lighter);
      letter-spacing: .08em;
      padding: 6px 10px 4px;
      text-transform: uppercase;
      margin: 0;
    }
    .sidebar__section-label--spaced { margin-top: 8px; }
    .nav-item {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 9px 12px;
      border-radius: 9px;
      cursor: pointer;
      transition: all .18s ease;
      color: var(--muted);
      font-size: 13.5px;
      font-weight: 500;
      text-decoration: none;
      margin-bottom: 2px;
    }
    .nav-item:hover {
      background: #F1F5F9;
      color: var(--text);
    }
    .nav-item--active {
      background: var(--indigo-light) !important;
      color: var(--indigo) !important;
    }
    .nav-item__icon { font-size: 15px; width: 18px; text-align: center; }
    .nav-item__label { flex: 1; }
    .nav-item__badge {
      background: var(--red); color: #fff;
      font-size: 10px; font-weight: 600;
      padding: 1px 6px; border-radius: 99px;
    }
    .sidebar__footer {
      padding: 12px 10px;
      border-top: 1px solid var(--border);
    }
    .user-chip {
      display: flex; align-items: center; gap: 10px;
      padding: 8px 10px;
      border-radius: 9px;
      cursor: pointer;
      transition: background .15s;
    }
    .user-chip:hover { background: #F1F5F9; }
    .avatar {
      width: 32px; height: 32px;
      border-radius: 50%;
      background: linear-gradient(135deg, #4F46E5, #9333EA);
      display: flex; align-items: center; justify-content: center;
      color: #fff; font-size: 12px; font-weight: 600;
      flex-shrink: 0;
    }
    .user-chip__info { flex: 1; min-width: 0; }
    .user-chip__name  { font-size: 13px; font-weight: 600; margin: 0; }
    .user-chip__email { font-size: 11px; color: var(--muted); margin: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .user-chip__more  { color: var(--lighter); font-size: 13px; }
  `]
})
export class SidebarComponent {
  closed = output<void>();

  isOpen   = signal(false);
  isMobile = signal(false);

  mainNav: NavItem[] = [
    { label: 'Dashboard', icon: 'pi-home',      route: '/dashboard' },
    { label: 'Inbox',     icon: 'pi-inbox',     route: '/inbox', badge: 3 },
    { label: 'Analytics', icon: 'pi-chart-bar', route: '/analytics' },
  ];

  toolsNav: NavItem[] = [
    { label: 'Compose AI Email', icon: 'pi-pencil', route: '/compose' },
    { label: 'Settings',         icon: 'pi-cog',    route: '/settings' },
  ];

  constructor() {
    this.checkMobile();
    window.addEventListener('resize', () => this.checkMobile());
  }

  private checkMobile(): void {
    this.isMobile.set(window.innerWidth <= 768);
    if (!this.isMobile()) this.isOpen.set(true);
  }

  open():  void { this.isOpen.set(true); }
  close(): void { this.isOpen.set(false); }
  toggle(): void { this.isOpen.update(v => !v); }

  onNavClick(): void {
    if (this.isMobile()) this.close();
  }
}