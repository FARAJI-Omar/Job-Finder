import { createFeatureSelector, createSelector } from '@ngrx/store';
import { JobsState } from './job.state';

// feature selector
export const selectJobsState = createFeatureSelector<JobsState>('jobs')

// general selectors
export const selectSearchResults = createSelector(
    selectJobsState,
    (state) => state.searchResults
);

export const selectFavorites = createSelector(
    selectJobsState,
    (state) => state.favorites
);

export const selectApplications = createSelector(
    selectJobsState,
    (state) => state.applications
);

export const selectIsLoading = createSelector(
    selectJobsState,
    (state) => state.loadingJobs
);

export const selectIsLoadingFavorites = createSelector(
    selectJobsState,
    (state) => state.loadingFavorites
);

export const selectIsLoadingApplications = createSelector(
    selectJobsState,
    (state) => state.loadingApplications
);

export const selectError = createSelector(
    selectJobsState,
    (state) => state.error
);

export const selectIsFavorite = (jobId: string) => createSelector(
    selectFavorites,
    (favorites) => favorites.some(fav => fav.id === jobId)
);

// mapped selector to combine search results with favorites and applications 
export const selectMappedSearchResults = createSelector(
    selectSearchResults,
    selectApplications,
    selectFavorites,
    (results, applications, favorites) => {return results.map( job => {
            // Check if this job id exists in the applications (applications have offerId)
            const isApplied = applications.some(app => app.offerId === job.id);

            // Check if this job id exists in the favorites (favorites are Job objects)
            const isFavorite = favorites.some(fav => fav.id === job.id);

            return{
                ...job,
                isFavorite: isFavorite,
                isApplied: isApplied
            };
        });
    }

);

// sort selector
export const selectCurrentSort = createSelector(
    selectJobsState,
    (state) => state.currentSort
);

// total counts selectors
export const selectTotalFavorites = createSelector(
    selectFavorites,
    (state) => state.length
);

export const selectTotalApplied = createSelector(
    selectApplications,
    (state) => state.length
);