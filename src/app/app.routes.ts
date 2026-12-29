import { Routes } from '@angular/router';
import { AppShellComponent } from './layout/app-shell.component';
import { authGuard } from './core/auth.guard';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { FeaturePlaceholderComponent } from './pages/feature-placeholder.component';
import { LoginComponent } from './pages/login/login.component';
import { PatientFormComponent } from './pages/patients/patient-form.component';
import { PatientListComponent } from './pages/patients/patient-list.component';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  {
    path: '',
    component: AppShellComponent,
    canActivate: [authGuard],
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
      { path: 'dashboard', component: DashboardComponent },
      { path: 'patients/new', component: PatientFormComponent },
      { path: 'patients', component: PatientListComponent },
      { path: 'feature/:feature', component: FeaturePlaceholderComponent },
    ],
  },
  { path: '**', redirectTo: 'dashboard' },
];
