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
  on(ApplicationActions.loadApplicationsSuccess, (state, { applications, totalPages, totalItems, currentPage }) => ({
    ...state,
    applications,
    currentPage,
    totalPages,
    totalItems,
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
  on(ApplicationActions.applyToJobSuccess, (state, { application }) => ({
    ...state,
    applications: [...state.applications, application],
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
  on(ApplicationActions.deleteApplicationSuccess, (state, { applicationId }) => ({
    ...state,
    applications: state.applications.filter(app => app.id !== applicationId),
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
