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
  on(FavoriteActions.loadFavoritesSuccess, (state, { favorites, totalPages, totalItems, currentPage }) => ({
    ...state,
    favorites,
    currentPage,
    totalPages,
    totalItems,
    loading: false,
    error: null,
  })),
  on(FavoriteActions.loadFavoritesFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
  })),

  // add favorite
  on(FavoriteActions.addFavorite, (state) => ({
    ...state,
    error: null,
  })),
  on(FavoriteActions.addFavoriteSuccess, (state, { favorite }) => ({
    ...state,
    favorites: [...state.favorites, favorite],
    error: null,
  })),
  on(FavoriteActions.addFavoriteFailure, (state, { error }) => ({
    ...state,
    error,
  })),

  // remove favorite
  on(FavoriteActions.removeFavorite, (state) => ({
    ...state,
    error: null,
  })),
  on(FavoriteActions.removeFavoriteSuccess, (state, { favoriteId }) => ({
    ...state,
    favorites: state.favorites.filter(f => f.id !== favoriteId),
    error: null,
  })),
  on(FavoriteActions.removeFavoriteFailure, (state, { error }) => ({
    ...state,
    error,
  }))
);
