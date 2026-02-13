import { createReducer, on } from '@ngrx/store';
import * as FavoriteActions from './favorite.actions';
import { initialFavoriteState } from './favorite.state';

export const favoritesFeatureKey = 'favorites';

export const favoritesReducer = createReducer(
  initialFavoriteState,

  // load favorites
  on(FavoriteActions.loadFavorites, (state) => ({
    ...state,
    loading: true,
    error: null,
  })),
  on(FavoriteActions.loadFavoritesSuccess, (state, { favorites, totalPages, currentPage }) => ({
    ...state,
    favorites,
    currentPage,
    totalPages,
    loading: false,
    error: null,
  })),
  on(FavoriteActions.loadFavoritesFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
  })),

  // toggle favorite
  on(FavoriteActions.toggleFavorite, (state) => ({
    ...state,
    error: null,
  })),
  on(FavoriteActions.toggleFavoriteSuccess, (state) => ({
    ...state,
    error: null,
  })),
  on(FavoriteActions.toggleFavoriteFailure, (state, { error }) => ({
    ...state,
    error,
  }))
);
