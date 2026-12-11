import { HttpInterceptorFn, HttpResponse } from '@angular/common/http';
import { tap } from 'rxjs';

export const logInterceptor: HttpInterceptorFn = (req, next) => {

  console.log(req)

  return next(req).pipe(
    tap(event =>{
      if( event instanceof HttpResponse){
        console.log(event.status)
        console.log(event.body)
      }
    })
  )
};
