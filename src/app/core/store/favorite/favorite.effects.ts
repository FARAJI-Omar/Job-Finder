import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { Store } from '@ngrx/store';
import { catchError, map, switchMap, of, EMPTY, withLatestFrom } from 'rxjs';
import { UserDataService } from '../../services/user-data.service';
import { AuthService } from '../../services/auth.service';
import * as FavoriteActions from './favorite.actions';
import { selectFavoritesCurrentPage } from './favorite.selectors';
import { inject } from '@angular/core/primitives/di';

@Injectable()
export class FavoriteEffects {
    private actions$ = inject(Actions);
    private store = inject(Store);
    private userDataService = inject(UserDataService);
    private authService = inject(AuthService);


  loadFavorites$ = createEffect(() =>
    this.actions$.pipe(
      ofType(FavoriteActions.loadFavorites),
      switchMap(({ page }) => {
        const userId = this.authService.getUserId();
        if (!userId) return EMPTY;
        return this.userDataService.getFavorites(userId, page).pipe(
          map(({ data, totalPages }) =>
            FavoriteActions.loadFavoritesSuccess({ favorites: data, totalPages, currentPage: page })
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

  toggleFavorite$ = createEffect(() =>
    this.actions$.pipe(
      ofType(FavoriteActions.toggleFavorite),
      switchMap(({ job }) => {
        const userId = this.authService.getUserId();
        if (!userId) return EMPTY;
        return this.userDataService.getAllFavorites(userId).pipe(
          switchMap((favorites) => {
            const existing = favorites.find((f) => f.id === job.id);
            if (existing) {
              return this.userDataService.removeFavorite(userId, job.id).pipe(
                map(() => FavoriteActions.toggleFavoriteSuccess({ job })),
                catchError((error) =>
                  of(
                    FavoriteActions.toggleFavoriteFailure({
                      error: error.message || 'Failed to remove favorite',
                    })
                  )
                )
              );
            } else {
              return this.userDataService.addFavorite(userId, job).pipe(
                map(() => FavoriteActions.toggleFavoriteSuccess({ job })),
                catchError((error) =>
                  of(
                    FavoriteActions.toggleFavoriteFailure({
                      error: error.message || 'Failed to add favorite',
                    })
                  )
                )
              );
            }
          })
        );
      })
    )
  );
}
