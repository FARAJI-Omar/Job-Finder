import { createReducer, on } from '@ngrx/store';
import * as JobsActions from './job.actions';
import { Job } from '../../models/Job';
import { Application } from '../../models/Application';
import { initialJobsState } from './job.state';


export const jobsFeatureKey = 'jobs';

export const jobsReducer = createReducer(
    initialJobsState,
    //search and load jobs
    on(JobsActions.loadJobs, (state, {sortBy}) => ({
        ...state,
        loadingJobs: true,
        error: null,
        currentSort: sortBy || state.currentSort,
    })),
    on(JobsActions.loadJobsSuccess, (state, { jobs }) => ({
        ...state,
        searchResults: jobs,
        loadingJobs: false,
        error: null
    })),
    //favorites
    on(JobsActions.loadFavorites, (state) => ({
        ...state,
        loadingFavorites: true,
        error: null
    })),
    on(JobsActions.loadFavoritesSuccess, (state, { favorites }) => ({
        ...state,
        favorites: favorites,
        loadingFavorites: false,
        error: null
    })),
    //add/remove favorites
    on(JobsActions.toggleFavorite, (state) => ({
        ...state,
        error: null
    })),
    on(JobsActions.toggleFavoriteSuccess, (state, { job }) => {
        const isAlreadyFavorite = state.favorites.some(f => f.id === job.id);

        return {
            ...state,
            favorites: isAlreadyFavorite ? state.favorites.filter(f => f.id !== job.id) : [...state.favorites, job],
            error: null
        };
    }),

    //applications 
    on(JobsActions.loadApplications, (state) => ({
        ...state,
        loadingApplications: true,
        error: null
    })),
    on(JobsActions.loadApplicationsSuccess, (state, { applications }) => ({
      ...state,
      applications: applications,
      loadingApplications: false,
      error: null
    })),
    on(JobsActions.applyToJob, 
        JobsActions.updateApplicationStatus, 
        JobsActions.updateApplicationNotes,
        JobsActions.deleteApplication, (state) => ({
        ...state,
        loadingApplications: true,
        error: null
    })),
    on(JobsActions.applyToJobSuccess, (state, {application}) => ({
        ...state,
        applications: [...state.applications, application],
        loadingApplications: false,
        error: null
    })),
    on(JobsActions.updateApplicationSuccess, (state, {application}) => ({
        ...state,
        applications: state.applications.map(app => app.id === application.id ? application: app),
        loadingApplications: false,
        error: null
    })),
    on(JobsActions.deleteApplicationSuccess, (state, {applicationId}) => ({
        ...state,
        applications: state.applications.filter(app => app.id !== applicationId),
        loadingApplications: false,
        error: null
    })),
    //failures
    on(
      JobsActions.loadJobsFailure,
      (state, { error }) => ({
        ...state,
        loadingJobs: false,
        error: error
      })
    ),
    on(
      JobsActions.loadFavoritesFailure,
      JobsActions.toggleFavoriteFailure,
      (state, { error }) => ({
        ...state,
        loadingFavorites: false,
        error: error
      })
    ),
    on(
      JobsActions.loadApplicationsFailure, 
      JobsActions.applyToJobFailure, 
      JobsActions.updateApplicationFailure,
      JobsActions.deleteApplicationFailure,
      (state, { error }) => ({
        ...state,
        loadingApplications: false,
        error: error
      })
    ),
    // sort
    on(JobsActions.setSort, (state, { sortBy }) => ({
        ...state,
        currentSort: sortBy
    }))
)
