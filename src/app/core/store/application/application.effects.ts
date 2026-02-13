import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { Store } from '@ngrx/store';
import { catchError, map, switchMap, of, EMPTY, withLatestFrom } from 'rxjs';
import { UserDataService } from '../../services/user-data.service';
import { AuthService } from '../../services/auth.service';
import * as ApplicationActions from './application.actions';
import { selectApplicationsCurrentPage } from './application.selectors';
import { inject } from '@angular/core/primitives/di';

@Injectable()
export class ApplicationEffects {
  private actions$ = inject(Actions);
  private store = inject(Store);
  private userDataService = inject(UserDataService);
  private authService = inject(AuthService);

  loadApplications$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ApplicationActions.loadApplications),
      switchMap(({ page }) => {
        const userId = this.authService.getUserId();
        if (!userId) return EMPTY;
        return this.userDataService.getApplications(userId, page).pipe(
          map(({ data, totalPages }) =>
            ApplicationActions.loadApplicationsSuccess({ applications: data, totalPages, currentPage: page })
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

  reloadAfterDelete$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ApplicationActions.deleteApplicationSuccess),
      withLatestFrom(this.store.select(selectApplicationsCurrentPage)),
      map(([, currentPage]) => ApplicationActions.loadApplications({ page: currentPage }))
    )
  );

  reloadAfterApply$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ApplicationActions.applyToJobSuccess),
      withLatestFrom(this.store.select(selectApplicationsCurrentPage)),
      map(([, currentPage]) => ApplicationActions.loadApplications({ page: currentPage }))
    )
  );
}
