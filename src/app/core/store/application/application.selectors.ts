import { createFeatureSelector, createSelector } from '@ngrx/store';
import { ApplicationState } from './application.state';

export const selectApplicationState =
  createFeatureSelector<ApplicationState>('applications');

export const selectApplications = createSelector(
  selectApplicationState,
  (state) => state.applications
);

export const selectIsLoadingApplications = createSelector(
  selectApplicationState,
  (state) => state.loading
);

export const selectApplicationError = createSelector(
  selectApplicationState,
  (state) => state.error
);

export const selectIsApplied = (offerId: string) =>
  createSelector(selectApplications, (applications) =>
    applications.some((app) => app.offerId === offerId)
  );

export const selectTotalApplied = createSelector(
  selectApplications,
  (applications) => applications.length
);

export const selectApplicationsCurrentPage = createSelector(
  selectApplicationState,
  (state) => state.currentPage
);

export const selectApplicationsTotalPages = createSelector(
  selectApplicationState,
  (state) => state.totalPages
);
