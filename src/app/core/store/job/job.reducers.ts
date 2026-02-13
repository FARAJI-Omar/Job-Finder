import { createReducer, on } from '@ngrx/store';
import * as JobsActions from './job.actions';
import { Job } from '../../models/Job';
import { Application } from '../../models/Application';
import { initialJobsState } from './job.state';


export const jobsFeatureKey = 'jobs';

export const jobsReducer = createReducer(
    initialJobsState,
    //search and load jobs
    on(JobsActions.loadJobs, (state) => ({
        ...state,
        loading: true,
        error: null
    })),
    on(JobsActions.loadJobsSuccess, (state, { jobs }) => ({
        ...state,
        searchResults: jobs
    })),
    //favorites
    on(JobsActions.loadFavorites, (state) => ({
        ...state,
        loading: true,
        error: null
    })),
    on(JobsActions.loadFavoritesSuccess, (state, { favorites }) => ({
        ...state,
        favorites: favorites,
        loading: false,
        error: null
    })),
    //add/remove favorites
    on(JobsActions.toggleFavorite, (state) => ({
        ...state,
        loading: true,
        error: null
    })),

    on(JobsActions.addFavoriteSuccess, (state, { job }) => ({
        ...state,
        favorites: [...state.favorites, job],
        loading: false,
        error: null
    })),
    on(JobsActions.removeFavoriteSuccess, (state, { jobId }) => ({
    ...state,
      favorites: state.favorites.filter(f => f.id !== jobId),
        loading: false,
        error: null
    })),
    //applications 
    on(JobsActions.loadApplications, (state) => ({
        ...state,
        loading: true,
        error: null
    })),
    on(JobsActions.loadApplicationsSuccess, (state, { applications }) => ({
      ...state,
      applications: applications,
      loading: false,
      error: null
    })),
    on(JobsActions.applyToJob, 
        JobsActions.updateApplicationStatus, 
        JobsActions.updateApplicationNotes, (state) => ({
        ...state,
        loading: true,
        error: null
    })),
    on(JobsActions.applyToJobSuccess, (state, {application}) => ({
        ...state,
        applications: [...state.applications, application],
        loading: false,
        error: null
    })),
    on(JobsActions.updateApplicationSuccess, (state, {application}) => ({
        ...state,
        applications: state.applications.map(app => app.id === application.id ? application: app),
        loading: false,
        error: null
    })),
    //failures
    on(
      JobsActions.loadApplicationsFailure, 
      JobsActions.applyToJobFailure, 
      JobsActions.updateApplicationFailure,
      JobsActions.loadJobsFailure,
      JobsActions.loadFavoritesFailure,
      JobsActions.addFavoriteFailure,
      (state, { error }) => ({
        ...state,
        loading: false,
        error: error
      })
  )
)
