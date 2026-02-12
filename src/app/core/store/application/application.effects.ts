import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, switchMap, of, EMPTY } from 'rxjs';
import { UserDataService } from '../../services/user-data.service';
import { AuthService } from '../../services/auth.service';
import * as ApplicationActions from './application.actions';
import { inject } from '@angular/core/primitives/di';

@Injectable()
export class ApplicationEffects {
  private actions$ = inject(Actions);
  private userDataService = inject(UserDataService);
  private authService = inject(AuthService);

  loadApplications$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ApplicationActions.loadApplications),
      switchMap(() => {
        const userId = this.authService.getUserId();
        if (!userId) return EMPTY;
        return this.userDataService.getApplications(userId).pipe(
          map((applications) =>
            ApplicationActions.loadApplicationsSuccess({ applications })
          ),
          catchError((error) =>
            of(
              ApplicationActions.loadApplicationsFailure({
                error: error.message || 'Failed to load applications',
              })
            )
          )
        );
      })
    )
  );

  applyToJob$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ApplicationActions.applyToJob),
      switchMap(({ job, notes }) => {
        const userId = this.authService.getUserId();
        if (!userId) return EMPTY;
        return this.userDataService.applyToJob(userId, job, notes).pipe(
          map((application) =>
            ApplicationActions.applyToJobSuccess({ application })
          ),
          catchError((error) =>
            of(
              ApplicationActions.applyToJobFailure({
                error: error.message || 'Failed to apply',
              })
            )
          )
        );
      })
    )
  );

  updateApplicationStatus$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ApplicationActions.updateApplicationStatus),
      switchMap(({ applicationId, newSatus }) =>
        this.userDataService
          .updateApplication(applicationId, { status: newSatus })
          .pipe(
            map((application) =>
              ApplicationActions.updateApplicationSuccess({ application })
            ),
            catchError((error) =>
              of(
                ApplicationActions.updateApplicationFailure({
                  error: error.message || 'Failed to update application',
                })
              )
            )
          )
      )
    )
  );

  updateApplicationNotes$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ApplicationActions.updateApplicationNotes),
      switchMap(({ applicationId, notes }) =>
        this.userDataService
          .updateApplication(applicationId, { notes })
          .pipe(
            map((application) =>
              ApplicationActions.updateApplicationSuccess({ application })
            ),
            catchError((error) =>
              of(
                ApplicationActions.updateApplicationFailure({
                  error: error.message || 'Failed to update notes',
                })
              )
            )
          )
      )
    )
  );

  deleteApplication$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ApplicationActions.deleteApplication),
      switchMap(({ applicationId }) =>
        this.userDataService.deleteApplication(applicationId).pipe(
          map(() =>
            ApplicationActions.deleteApplicationSuccess({ applicationId })
          ),
          catchError((error) =>
            of(
              ApplicationActions.deleteApplicationFailure({
                error: error.message || 'Failed to delete application',
              })
            )
          )
        )
      )
    )
  );
}
