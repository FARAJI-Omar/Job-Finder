import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { Store } from '@ngrx/store';
import { catchError, map, switchMap, of, EMPTY, tap, withLatestFrom } from 'rxjs';
import { UserDataService } from '../../services/user-data.service';
import { AuthService } from '../../services/auth.service';
import { JobSearchService } from '../../services/job-search.service';
import * as FavoriteActions from './favorite.actions';
import { selectFavoritesCurrentPage } from './favorite.selectors';
import { inject } from '@angular/core/primitives/di';

@Injectable()
export class FavoriteEffects {
    private actions$ = inject(Actions);
    private store = inject(Store);
    private userDataService = inject(UserDataService);
    private authService = inject(AuthService);
    private jobSearchService = inject(JobSearchService);


  loadFavorites$ = createEffect(() =>
    this.actions$.pipe(
      ofType(FavoriteActions.loadFavorites),
      switchMap(({ page }) => {
        const userId = this.authService.getUserId();
        if (!userId) return EMPTY;
        return this.userDataService.getFavorites(userId, page).pipe(
          map(({ data, totalPages, totalItems }) =>
            FavoriteActions.loadFavoritesSuccess({ favorites: data, totalPages, totalItems, currentPage: page })
          ),
          catchError((error) =>
            of(
              FavoriteActions.loadFavoritesFailure({
                error: error.message || 'Failed to load favorites',
              })
            )
          )
        );
      })
    )
  );

  addFavorite$ = createEffect(() =>
    this.actions$.pipe(
      ofType(FavoriteActions.addFavorite),
      switchMap(({ job }) => {
        const userId = this.authService.getUserId();
        if (!userId) return EMPTY;
        return this.userDataService.addFavorite(userId, job).pipe(
          map(() => FavoriteActions.addFavoriteSuccess({ job })),
          tap(() => this.jobSearchService.loadUserData()),
          catchError((error) =>
            of(
              FavoriteActions.addFavoriteFailure({
                error: error.message || 'Failed to add favorite',
              })
            )
          )
        );
      })
    )
  );

  removeFavorite$ = createEffect(() =>
    this.actions$.pipe(
      ofType(FavoriteActions.removeFavorite),
      switchMap(({ jobId }) => {
        const userId = this.authService.getUserId();
        if (!userId) return EMPTY;
        return this.userDataService.removeFavorite(userId, jobId).pipe(
          map(() => FavoriteActions.removeFavoriteSuccess({ jobId })),
          tap(() => this.jobSearchService.loadUserData()),
          catchError((error) =>
            of(
              FavoriteActions.removeFavoriteFailure({
                error: error.message || 'Failed to remove favorite',
              })
            )
          )
        );
      })
    )
  );

  reloadAfterRemove$ = createEffect(() =>
    this.actions$.pipe(
      ofType(FavoriteActions.removeFavoriteSuccess),
      withLatestFrom(this.store.select(selectFavoritesCurrentPage)),
      map(([, currentPage]) =>
        FavoriteActions.loadFavorites({ page: currentPage })
      )
    )
  );
}
