import { HttpInterceptorFn } from '@angular/common/http';

export const authTokenInterceptor: HttpInterceptorFn = (req, next) => {
  const token = sessionStorage.getItem('auth-token');
  const normalizedToken =
    token && token !== 'undefined' && token !== 'null' ? token.trim() : '';

  if (!normalizedToken || req.url.includes('/auth/login')) {
    return next(req);
  }

  const authReq = req.clone({
    setHeaders: {
      Authorization: `Bearer ${normalizedToken}`,
    },
  });

  return next(authReq);
};
