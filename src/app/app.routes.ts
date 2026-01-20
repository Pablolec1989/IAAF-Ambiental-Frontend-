import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadChildren: () => import('./dashboard-init/dashboard/dashboard.routes.js')
  }
];
