import { Routes } from '@angular/router';
import { Login } from './features/auth/login/login';
import { AdminLayout } from './shared/layout/admin-layout/admin-layout';
import { Dashboard } from './features/dashboard/pages/dashboard/dashboard';


export const routes: Routes = [

  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },

  {
    path: 'login',
    component: Login
  },

  {
    path: '',
    component: AdminLayout,

    children: [

      {
        path: 'dashboard',
        component: Dashboard
      }

    ]
  }

];