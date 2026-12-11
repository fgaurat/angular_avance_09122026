import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Auth } from './auth';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router)
  const authService = inject(Auth)
  const isAdmin = authService.isAdmin()

  if (!isAdmin()){
    return router.createUrlTree(['/forbidden'])
  }
  return isAdmin();
};
