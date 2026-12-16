import { Routes } from '@angular/router';
import { LoginComponent } from './features/login/login.component';
import { HomeComponent } from './core/layouts/home/home.component';
import { AuthGuard } from './core/guard/auth.guard';
import { AdminHomeComponent } from './features/admin-home/admin-home.component';
import { SellerHomeComponent } from './features/seller-home/seller-home.component';
import { AdminMenuComponent } from './features/admin-menu/admin-menu.component';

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
    children: [
      {
        path: 'admin',
        canActivate: [AuthGuard],
        data: {
          menuCode: ['ADMIN'],
        },
        children: [
          {
            path: 'dashboard',
            component: AdminHomeComponent,
          },
          {
            path: 'menu',
            component: AdminMenuComponent,
          },
        ],
      },
      {
        path: 'seller',
        canActivate: [AuthGuard],
        data: {
          menuCode: ['SELLER'],
        },
        children: [
          {
            path: 'dashboard',
            component: SellerHomeComponent,
          },
        ],
      },
    ],
  },
];
