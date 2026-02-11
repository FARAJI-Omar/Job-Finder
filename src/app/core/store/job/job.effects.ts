import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, switchMap, of } from 'rxjs';
import { JobApiService } from '../../services/job-api.service';
import { UserDataService } from '../../services/user-data.service';
import * as JobActions from './job.actions';
import { inject } from '@angular/core/primitives/di';


@Injectable()
export class JobEffects{
    private actions$ = inject(Actions);
    private jobService = inject(JobApiService);
    private userDataService = inject(UserDataService);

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
        switchMap(() =>
          this.userDataService.getFavorites('1').pipe(
            map(favorites => JobActions.loadFavoritesSuccess({ favorites })),
            catchError(error =>
              of(JobActions.loadFavoritesFailure({ error: error.message || 'Failed to load favorites' }))
            )
          )
        )
      )
    );

    toggleFavorite$ = createEffect(() =>
      this.actions$.pipe(
        ofType(JobActions.toggleFavorite),
        switchMap(({ job }) =>
          this.userDataService.getFavorites('1').pipe(
            switchMap(favorites => {
              const existing = favorites.find(f => f.id === job.id);
              if (existing) {
                // Remove favorite
                return this.userDataService.removeFavorite('1', job.id).pipe(
                  map(() => JobActions.toggleFavoriteSuccess({ job })),
                  catchError(error =>
                    of(JobActions.toggleFavoriteFailure({ error: error.message || 'Failed to remove favorite' }))
                  )
                );
              } else {
                // Add favorite
                return this.userDataService.addFavorite('1', job).pipe(
                  map(() => JobActions.toggleFavoriteSuccess({ job })),
                  catchError(error =>
                    of(JobActions.toggleFavoriteFailure({ error: error.message || 'Failed to add favorite' }))
                  )
                );
              }
            })
          )
        )
      )
    );

    // ── Applications (JSON server) ──

    loadApplications$ = createEffect(() =>
      this.actions$.pipe(
        ofType(JobActions.loadApplications),
        switchMap(() =>
          this.userDataService.getApplications('1').pipe(
            map(applications => JobActions.loadApplicationsSuccess({ applications })),
            catchError(error =>
              of(JobActions.loadApplicationsFailure({ error: error.message || 'Failed to load applications' }))
            )
          )
        )
      )
    );

    applyToJob$ = createEffect(() =>
      this.actions$.pipe(
        ofType(JobActions.applyToJob),
        switchMap(({ job, notes }) =>
          this.userDataService.applyToJob('1', job, notes).pipe(
            map(application => JobActions.applyToJobSuccess({ application })),
            catchError(error =>
              of(JobActions.applyToJobFailure({ error: error.message || 'Failed to apply' }))
            )
          )
        )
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
}