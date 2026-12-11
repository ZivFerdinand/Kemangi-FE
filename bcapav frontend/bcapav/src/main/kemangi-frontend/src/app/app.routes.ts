import { Routes } from '@angular/router';
import { LoginComponent } from './features/login/login.component';
import { HomeComponent } from './core/layouts/home/home.component';
import { AuthGuard } from './core/guard/auth.guard';
import { DashboardComponent } from './features/dashboard/dashboard.component';
import { SellerHomeComponent } from './features/seller-home/seller-home.component';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'login',
  },
  {
    path: 'login',
    component: LoginComponent,
  },
  {
    path: 'home',
    component: HomeComponent,
    // canActivate: [AuthGuard],
    children: [
      {
        path: 'dashboard',
        component: DashboardComponent,
      },
      {
        path: 'seller',
        component: SellerHomeComponent,
      },
    ],
  },
];
