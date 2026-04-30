import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full'
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./pages/dashboard/dashboard.component').then(m => m.DashboardComponent)
  },
  {
    path: 'inbox',
    loadComponent: () => import('./pages/inbox/inbox.component').then(m => m.InboxComponent)
  },
  {
    path: 'inbox/:id',
    loadComponent: () => import('./pages/email-details/email-details.component').then(m => m.EmailDetailComponent)
  },
  {
    path: 'analytics',
    loadComponent: () => import('./pages/analytics/analytics.component').then(m => m.AnalyticsComponent)
  },
  {
    path: 'compose',
    loadComponent: () => import('./pages/compose-ai/compose-ai.component').then(m => m.ComposeAiComponent)
  },
  {
    path: 'settings',
    loadComponent: () => import('./pages/settings/settings.component').then(m => m.SettingsComponent)
  },
  {
    path: '**',
    redirectTo: 'dashboard'
  }
];