import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';

export const authGuard: CanActivateFn = (route, state) => {

  const router = inject(Router);

  const seller = localStorage.getItem('seller');

  if (seller) {
    return true;
  } else {
    router.navigate(['seller-auth']);
    return false;
  }
};
