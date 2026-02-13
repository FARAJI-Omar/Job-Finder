import { createReducer, on } from '@ngrx/store';
import * as ApplicationActions from './application.actions';
import { initialApplicationState } from './application.state';

export const applicationsFeatureKey = 'applications';

export const applicationsReducer = createReducer(
  initialApplicationState,

  // load applications
  on(ApplicationActions.loadApplications, (state) => ({
    ...state,
    loading: true,
    error: null,
  })),
  on(ApplicationActions.loadApplicationsSuccess, (state, { applications, totalPages, currentPage }) => ({
    ...state,
    applications,
    currentPage,
    totalPages,
    loading: false,
    error: null,
  })),
  on(ApplicationActions.loadApplicationsFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
  })),

  // apply to job
  on(ApplicationActions.applyToJob, (state) => ({
    ...state,
    loading: true,
    error: null,
  })),
  on(
    ApplicationActions.updateApplicationStatus,
    ApplicationActions.updateApplicationNotes,
    ApplicationActions.deleteApplication,
    (state) => ({
      ...state,
      error: null,
    })
  ),
  on(ApplicationActions.applyToJobSuccess, (state) => ({
    ...state,
    // Don't modify array - reloadAfterApply$ effect will fetch updated data
    loading: false,
    error: null,
  })),

  // update application
  on(ApplicationActions.updateApplicationSuccess, (state, { application }) => ({
    ...state,
    applications: state.applications.map((app) =>
      app.id === application.id ? application : app
    ),
    loading: false,
    error: null,
  })),

  // delete application
  on(ApplicationActions.deleteApplicationSuccess, (state) => ({
    ...state,
    loading: false,
    error: null,
  })),

  // failures
  on(
    ApplicationActions.applyToJobFailure,
    ApplicationActions.updateApplicationFailure,
    ApplicationActions.deleteApplicationFailure,
    (state, { error }) => ({
      ...state,
      loading: false,
      error,
    })
  )
);
