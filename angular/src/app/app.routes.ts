import { Routes } from '@angular/router';
import { HomeComponent } from './features/home';
import { DashboardComponent } from './features/dashboard';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'dashboard', component: DashboardComponent },
];
