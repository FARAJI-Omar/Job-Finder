import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { Store } from '@ngrx/store';
import { Actions, ofType } from '@ngrx/effects';
import { selectFavorites, selectIsLoadingFavorites, selectFavoriteError, selectFavoritesCurrentPage, selectFavoritesTotalPages, selectTotalFavorites } from '../../../store/favorite/favorite.selectors';
import * as FavoriteActions from '../../../store/favorite/favorite.actions';
import { NgxSkeletonLoaderComponent } from 'ngx-skeleton-loader';
import { CommonModule } from '@angular/common';
import { CompanyLogoPipe } from '../../../shared/pipes/company-logo.pipe';
import { TimeAgoPipe } from '../../../shared/pipes/time-ago.pipe';
import { Pagination } from '../../../shared/components/pagination/pagination';
import { AlertMessage } from '../../../shared/components/alert-message/alert-message';
import { ConfirmationDialog } from '../../../shared/components/confirmation-dialog/confirmation-dialog';

@Component({
  selector: 'app-favorites',
  imports: [NgxSkeletonLoaderComponent, CommonModule, CompanyLogoPipe, TimeAgoPipe, Pagination, AlertMessage, ConfirmationDialog],
  templateUrl: './favorites.html',
})
export class Favorites implements OnInit {
  private store = inject(Store);
  private actions$ = inject(Actions);
  
  favorites = this.store.selectSignal(selectFavorites);
  isLoading = this.store.selectSignal(selectIsLoadingFavorites);
  error = this.store.selectSignal(selectFavoriteError);
  currentPage = this.store.selectSignal(selectFavoritesCurrentPage);
  totalPages = this.store.selectSignal(selectFavoritesTotalPages);
  successMessage = signal('');
  showDeleteDialog = signal(false);
  jobToRemove = signal<string | null>(null);

  totalFavorites  = this.store.selectSignal(selectTotalFavorites);
  
  ngOnInit(): void {
    this.store.dispatch(FavoriteActions.loadFavorites({ page: 1 }));
    
    // Listen for success actions
    this.actions$.pipe(
      ofType(FavoriteActions.removeFavoriteSuccess)
    ).subscribe(() => {
      this.successMessage.set('Favori supprimé avec succès');
      setTimeout(() => this.successMessage.set(''), 2000);
    });
  }
  
  removeFavorite(favoriteId: string): void {
    this.jobToRemove.set(favoriteId);
    this.showDeleteDialog.set(true);
  }

  confirmRemove(): void {
    const favoriteId = this.jobToRemove();
    if (favoriteId) {
      this.store.dispatch(FavoriteActions.removeFavorite({ favoriteId }));
    }
    this.showDeleteDialog.set(false);
    this.jobToRemove.set(null);
  }

  cancelRemove(): void {
    this.showDeleteDialog.set(false);
    this.jobToRemove.set(null);
  }
  
  onPageChange(page: number): void {
    this.store.dispatch(FavoriteActions.loadFavorites({ page }));
  }
}
