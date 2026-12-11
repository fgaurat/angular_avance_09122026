import { Routes } from '@angular/router';
import { Page01 } from './pages/page-01/page-01';
import { Page02 } from './pages/page-02/page-02';
import { Page03 } from './pages/page-03/page-03';
import { PageNotFound } from './page-not-found/page-not-found';
import { Page04 } from './pages/page-04/page-04';
import { todosResolver } from './todos-resolver';
import { authGuard } from './auth-guard';
import { PageForbidden } from './page-forbidden/page-forbidden';

export const routes: Routes = [
  { path: 'page-01', component: Page01 },
  // {path:"page-02",component:Page02},
  { path: 'page-02', loadComponent: () => import('./pages/page-02/page-02').then((m) => m.Page02) },
  { path: 'page-03/:firstName', component: Page03 },
  // {path:"page-03",redirectTo:"/page-03/default"},

  {
    path: 'page-04',
    component: Page04,
    canActivate: [authGuard],
    resolve: {
      todos: todosResolver,
    },
  },

  { path: 'forbidden', component: PageForbidden },
  { path: '**', component: PageNotFound },
];
