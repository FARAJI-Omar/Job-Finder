import { createAction, emptyProps, props } from '@ngrx/store';
import { Job } from '../../models/Job';

export const loadFavorites = createAction(
  '[Favorites] Load Favorites',
  emptyProps
);

export const loadFavoritesSuccess = createAction(
  '[Favorites] Load Favorites Success',
  props<{ favorites: Job[] }>()
);

export const loadFavoritesFailure = createAction(
  '[Favorites] Load Favorites Failure',
  props<{ error: string }>()
);

export const toggleFavorite = createAction(
  '[Favorites] Toggle Favorite',
  props<{ job: Job }>()
);

export const toggleFavoriteSuccess = createAction(
  '[Favorites] Toggle Favorite Success',
  props<{ job: Job }>()
);

export const toggleFavoriteFailure = createAction(
  '[Favorites] Toggle Favorite Failure',
  props<{ error: string }>()
);
