import { Component, computed, inject, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { selectFavorites, selectIsLoadingFavorites, selectFavoriteError, selectFavoritesCurrentPage, selectFavoritesTotalPages } from '../../../store/favorite/favorite.selectors';
import * as FavoriteActions from '../../../store/favorite/favorite.actions';
import { NgxSkeletonLoaderComponent } from 'ngx-skeleton-loader';
import { CommonModule } from '@angular/common';
import { CompanyLogoPipe } from '../../../shared/pipes/company-logo.pipe';
import { TimeAgoPipe } from '../../../shared/pipes/time-ago.pipe';
import { Pagination } from '../../../shared/components/pagination/pagination';

@Component({
  selector: 'app-favorites',
  imports: [NgxSkeletonLoaderComponent, CommonModule, CompanyLogoPipe, TimeAgoPipe, Pagination],
  templateUrl: './favorites.html',
})
export class Favorites implements OnInit {
  private store = inject(Store);
  
  favorites = this.store.selectSignal(selectFavorites);
  isLoading = this.store.selectSignal(selectIsLoadingFavorites);
  error = this.store.selectSignal(selectFavoriteError);
  currentPage = this.store.selectSignal(selectFavoritesCurrentPage);
  totalPages = this.store.selectSignal(selectFavoritesTotalPages);
  
  ngOnInit(): void {
    this.store.dispatch(FavoriteActions.loadFavorites({ page: 1 }));
  }
  
  removeFavorite(jobId: string): void {
    this.store.dispatch(FavoriteActions.removeFavorite({ jobId }));
  }
  
  onPageChange(page: number): void {
    this.store.dispatch(FavoriteActions.loadFavorites({ page }));
  }
}
