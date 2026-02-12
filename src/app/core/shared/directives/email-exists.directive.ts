import { Directive, inject } from '@angular/core';
import { AbstractControl, AsyncValidator, NG_ASYNC_VALIDATORS, ValidationErrors } from '@angular/forms';
import { Observable, of, timer } from 'rxjs';
import { map, switchMap, catchError } from 'rxjs/operators';
import { AuthService } from '../../services/auth.service';

@Directive({
  selector: '[appEmailExists]',
  providers: [
    {
      provide: NG_ASYNC_VALIDATORS,
      useExisting: EmailExistsDirective,
      multi: true,
    },
  ],
  standalone: true,
})
export class EmailExistsDirective implements AsyncValidator {
  private authService = inject(AuthService);

  validate(control: AbstractControl): Observable<ValidationErrors | null> {
    if (!control.value) {
      return of(null);
    }

    return timer(500).pipe(
      switchMap(() => this.authService.checkEmailExists(control.value as string)),
      map(exists => (exists ? { emailExists: true } : null)),
      catchError(() => of(null))
    );
  }
}
