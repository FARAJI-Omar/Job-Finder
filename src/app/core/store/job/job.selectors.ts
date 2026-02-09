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
    (state) => state.loading
);

export const selectError = createSelector(
    selectJobsState,
    (state) => state.error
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

// total counts selectors
export const selectTotalFavorites = createSelector(
    selectFavorites,
    (state) => state.length
);

export const selectTotalApplied = createSelector(
    selectApplications,
    (state) => state.length
);