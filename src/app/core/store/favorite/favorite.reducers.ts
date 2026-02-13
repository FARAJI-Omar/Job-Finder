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
  on(FavoriteActions.loadFavoritesSuccess, (state, { favorites }) => ({
    ...state,
    favorites,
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
  on(FavoriteActions.toggleFavoriteSuccess, (state, { job }) => {
    const isAlreadyFavorite = state.favorites.some((f) => f.id === job.id);
    return {
      ...state,
      favorites: isAlreadyFavorite
        ? state.favorites.filter((f) => f.id !== job.id)
        : [...state.favorites, job],
      error: null,
    };
  }),
  on(FavoriteActions.toggleFavoriteFailure, (state, { error }) => ({
    ...state,
    error,
  }))
);
