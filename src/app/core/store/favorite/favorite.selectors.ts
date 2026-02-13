import { createFeatureSelector, createSelector } from '@ngrx/store';
import { FavoriteState } from './favorite.state';

export const selectFavoriteState =
  createFeatureSelector<FavoriteState>('favorites');

export const selectFavorites = createSelector(
  selectFavoriteState,
  (state) => state.favorites
);

export const selectIsLoadingFavorites = createSelector(
  selectFavoriteState,
  (state) => state.loading
);

export const selectFavoriteError = createSelector(
  selectFavoriteState,
  (state) => state.error
);

export const selectIsFavorite = (jobId: string) =>
  createSelector(selectFavorites, (favorites) =>
    favorites.some((fav) => fav.id === jobId)
  );

export const selectTotalFavorites = createSelector(
  selectFavoriteState,
  (state) => state.totalItems
);

export const selectFavoritesCurrentPage = createSelector(
  selectFavoriteState,
  (state) => state.currentPage
);

export const selectFavoritesTotalPages = createSelector(
  selectFavoriteState,
  (state) => state.totalPages
);
