import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { AuthGuard } from './services/auth-guard';
import { User } from './pages/user/user';
import { Home } from './pages/home/home';
import { Livro } from './pages/livro/livro';
import { Autor } from './pages/autor/autor';
import { Clientes } from './pages/clientes/clientes';
import { Admin } from './pages/admin/admin';
import { AdminGuard } from './services/admin-guard';
import { PrivateLayout } from './layouts/private-layout/private-layout';

export const routes: Routes = [
  { path: 'login', component: Login },
  {
    path: '',
    component: PrivateLayout,
    canActivate: [AuthGuard],
    children: [
      { path: 'home', component: Home },
      { path: 'user', component: User },
      { path: 'livro', component: Livro },
      { path: 'autor', component: Autor },
      { path: 'clientes', component: Clientes },
      { path: 'admin', component: Admin, canActivate: [AdminGuard] },
      { path: '', redirectTo: 'home', pathMatch: 'full' },
    ],
  },
  { path: '**', redirectTo: 'login' },
];
