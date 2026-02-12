import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, switchMap, of, EMPTY } from 'rxjs';
import { JobApiService } from '../../services/job-api.service';
import { UserDataService } from '../../services/user-data.service';
import { AuthService } from '../../services/auth.service';
import * as JobActions from './job.actions';
import { inject } from '@angular/core/primitives/di';


@Injectable()
export class JobEffects{
    private actions$ = inject(Actions);
    private jobService = inject(JobApiService);
    private userDataService = inject(UserDataService);
    private authService = inject(AuthService);

    // Jobs (external API) 
    loadJobs$ = createEffect(() =>
    this.actions$.pipe(
      ofType(JobActions.loadJobs),
      switchMap((action) =>
        this.jobService.getJobs(action.keyword, action.location, action.sortBy).pipe(
          map((jobs) => JobActions.loadJobsSuccess({ jobs })),
          catchError((error) => 
            of(JobActions.loadJobsFailure({ error: error.message || 'Failed to fetch jobs' }))
          )
        )
      )
    )
  );

    // Favorites (JSON server) 

    loadFavorites$ = createEffect(() =>
      this.actions$.pipe(
        ofType(JobActions.loadFavorites),
        switchMap(() => {
          const userId = this.authService.getUserId();
          if (!userId) return EMPTY;
          return this.userDataService.getFavorites(userId).pipe(
            map(favorites => JobActions.loadFavoritesSuccess({ favorites })),
            catchError(error =>
              of(JobActions.loadFavoritesFailure({ error: error.message || 'Failed to load favorites' }))
            )
          );
        })
      )
    );

    toggleFavorite$ = createEffect(() =>
      this.actions$.pipe(
        ofType(JobActions.toggleFavorite),
        switchMap(({ job }) => {
          const userId = this.authService.getUserId();
          if (!userId) return EMPTY;
          return this.userDataService.getFavorites(userId).pipe(
            switchMap(favorites => {
              const existing = favorites.find(f => f.id === job.id);
              if (existing) {
                // Remove favorite
                return this.userDataService.removeFavorite(userId, job.id).pipe(
                  map(() => JobActions.toggleFavoriteSuccess({ job })),
                  catchError(error =>
                    of(JobActions.toggleFavoriteFailure({ error: error.message || 'Failed to remove favorite' }))
                  )
                );
              } else {
                // Add favorite
                return this.userDataService.addFavorite(userId, job).pipe(
                  map(() => JobActions.toggleFavoriteSuccess({ job })),
                  catchError(error =>
                    of(JobActions.toggleFavoriteFailure({ error: error.message || 'Failed to add favorite' }))
                  )
                );
              }
            })
          );
        })
      )
    );

    // ── Applications (JSON server) ──

    loadApplications$ = createEffect(() =>
      this.actions$.pipe(
        ofType(JobActions.loadApplications),
        switchMap(() => {
          const userId = this.authService.getUserId();
          if (!userId) return EMPTY;
          return this.userDataService.getApplications(userId).pipe(
            map(applications => JobActions.loadApplicationsSuccess({ applications })),
            catchError(error =>
              of(JobActions.loadApplicationsFailure({ error: error.message || 'Failed to load applications' }))
            )
          );
        })
      )
    );

    applyToJob$ = createEffect(() =>
      this.actions$.pipe(
        ofType(JobActions.applyToJob),
        switchMap(({ job, notes }) => {
          const userId = this.authService.getUserId();
          if (!userId) return EMPTY;
          return this.userDataService.applyToJob(userId, job, notes).pipe(
            map(application => JobActions.applyToJobSuccess({ application })),
            catchError(error =>
              of(JobActions.applyToJobFailure({ error: error.message || 'Failed to apply' }))
            )
          );
        })
      )
    );

    updateApplicationStatus$ = createEffect(() =>
      this.actions$.pipe(
        ofType(JobActions.updateApplicationStatus),
        switchMap(({ applicationId, newSatus }) =>
          this.userDataService.updateApplication(applicationId, { status: newSatus }).pipe(
            map(application => JobActions.updateApplicationSuccess({ application })),
            catchError(error =>
              of(JobActions.updateApplicationFailure({ error: error.message || 'Failed to update application' }))
            )
          )
        )
      )
    );

    updateApplicationNotes$ = createEffect(() =>
      this.actions$.pipe(
        ofType(JobActions.updateApplicationNotes),
        switchMap(({ applicationId, notes }) =>
          this.userDataService.updateApplication(applicationId, { notes }).pipe(
            map(application => JobActions.updateApplicationSuccess({ application })),
            catchError(error =>
              of(JobActions.updateApplicationFailure({ error: error.message || 'Failed to update notes' }))
            )
          )
        )
      )
    );

    deleteApplication$ = createEffect(() =>
      this.actions$.pipe(
        ofType(JobActions.deleteApplication),
        switchMap(({ applicationId }) =>
          this.userDataService.deleteApplication(applicationId).pipe(
            map(() => JobActions.deleteApplicationSuccess({ applicationId })),
            catchError(error =>
              of(JobActions.deleteApplicationFailure({ error: error.message || 'Failed to delete application' }))
            )
          )
        )
      )
    );
}