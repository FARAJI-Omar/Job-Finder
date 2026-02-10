import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, switchMap, of } from 'rxjs';
import { JobApiService } from '../../services/job-api.service';
import * as JobActions from './job.actions';
import { inject } from '@angular/core/primitives/di';


@Injectable()
export class JobEffects{
    private actions$ = inject(Actions);
    private jobService = inject(JobApiService);

    loadJobs$ = createEffect(() =>
    this.actions$.pipe(
      ofType(JobActions.loadJobs),
      switchMap((action) =>
        this.jobService.getJobs(action.keyword, action.location).pipe(
          map((jobs) => JobActions.loadJobsSuccess({ jobs })),
          catchError((error) => 
            of(JobActions.loadJobsFailure({ error: error.message || 'Failed to fetch jobs' }))
          )
        )
      )
    )
  );
}