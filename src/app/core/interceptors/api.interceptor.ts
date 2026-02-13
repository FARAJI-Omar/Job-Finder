import { HttpInterceptorFn } from '@angular/common/http';
import { env } from '../../../env';

export const apiInterceptor: HttpInterceptorFn = (req, next) => {
  // add auth header for requests to the USA Jobs API
  if (req.url.includes(env.base_url)) {
    const clonedRequest = req.clone({
      setHeaders: {
        'Authorization-Key': env.api_key
      }
    });
    return next(clonedRequest);
  }
  
  return next(req);
};
