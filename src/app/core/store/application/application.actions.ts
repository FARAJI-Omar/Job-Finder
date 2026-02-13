import { createAction, props } from '@ngrx/store';
import { Job } from '../../models/Job';
import { Application } from '../../models/Application';

export const loadApplications = createAction(
  '[Applications] Load Applications',
  props<{ page: number }>()
);

export const loadApplicationsSuccess = createAction(
  '[Applications] Load Applications Success',
  props<{ applications: Application[]; totalPages: number; totalItems: number; currentPage: number }>()
);

export const loadApplicationsFailure = createAction(
  '[Applications] Load Applications Failure',
  props<{ error: string }>()
);

export const applyToJob = createAction(
  '[Applications] Apply To Job',
  props<{ job: Job; notes?: string }>()
);

export const applyToJobSuccess = createAction(
  '[Applications] Apply To Job Success',
  props<{ application: Application }>()
);

export const applyToJobFailure = createAction(
  '[Applications] Apply To Job Failure',
  props<{ error: string }>()
);

export const updateApplicationStatus = createAction(
  '[Applications] Update Application Status',
  props<{ applicationId: string; newSatus: 'en_attente' | 'accepté' | 'refusé' }>()
);

export const updateApplicationNotes = createAction(
  '[Applications] Update Application Notes',
  props<{ applicationId: string; notes: string }>()
);

export const updateApplicationSuccess = createAction(
  '[Applications] Update Application Success',
  props<{ application: Application }>()
);

export const updateApplicationFailure = createAction(
  '[Applications] Update Application Failure',
  props<{ error: string }>()
);

export const deleteApplication = createAction(
  '[Applications] Delete Application',
  props<{ applicationId: string }>()
);

export const deleteApplicationSuccess = createAction(
  '[Applications] Delete Application Success',
  props<{ applicationId: string }>()
);

export const deleteApplicationFailure = createAction(
  '[Applications] Delete Application Failure',
  props<{ error: string }>()
);
