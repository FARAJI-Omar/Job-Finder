import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, switchMap, of, EMPTY } from 'rxjs';
import { UserDataService } from '../../services/user-data.service';
import { AuthService } from '../../services/auth.service';
import * as FavoriteActions from './favorite.actions';
import { inject } from '@angular/core/primitives/di';

@Injectable()
export class FavoriteEffects {
    private actions$ = inject(Actions);
    private userDataService = inject(UserDataService);
    private authService = inject(AuthService);


  loadFavorites$ = createEffect(() =>
    this.actions$.pipe(
      ofType(FavoriteActions.loadFavorites),
      switchMap(() => {
        const userId = this.authService.getUserId();
        if (!userId) return EMPTY;
        return this.userDataService.getFavorites(userId).pipe(
          map((favorites) =>
            FavoriteActions.loadFavoritesSuccess({ favorites })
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
        return this.userDataService.getFavorites(userId).pipe(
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
              return this.userDataService.addFavorite(this.userId, job).pipe(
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
