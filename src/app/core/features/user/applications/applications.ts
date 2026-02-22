import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { Store } from '@ngrx/store';
import { Actions, ofType } from '@ngrx/effects';
import { selectApplications, selectIsLoadingApplications, selectApplicationError, selectApplicationsCurrentPage, selectApplicationsTotalPages, selectTotalApplied } from '../../../store/application/application.selectors';
import * as ApplicationActions from '../../../store/application/application.actions';
import { NgxSkeletonLoaderComponent } from 'ngx-skeleton-loader';
import { CommonModule } from '@angular/common';
import { CompanyLogoPipe } from '../../../shared/pipes/company-logo.pipe';
import { FormsModule } from '@angular/forms';
import { Pagination } from '../../../shared/components/pagination/pagination';
import { AlertMessage } from '../../../shared/components/alert-message/alert-message';
import { ConfirmationDialog } from '../../../shared/components/confirmation-dialog/confirmation-dialog';


@Component({
  selector: 'app-applications',
  imports: [NgxSkeletonLoaderComponent, CommonModule, CompanyLogoPipe, FormsModule, Pagination, AlertMessage, ConfirmationDialog],
  templateUrl: './applications.html',
})
export class Applications implements OnInit {
  private store = inject(Store);
  private actions$ = inject(Actions);

  
  applications = this.store.selectSignal(selectApplications);
  isLoading = this.store.selectSignal(selectIsLoadingApplications);
  error = this.store.selectSignal(selectApplicationError);
  currentPage = this.store.selectSignal(selectApplicationsCurrentPage);
  totalPages = this.store.selectSignal(selectApplicationsTotalPages);
  totalApplied = this.store.selectSignal(selectTotalApplied);
  successMessage = signal('');
  showDeleteDialog = signal(false);
  applicationToDelete = signal<string | null>(null);

  totalApplications = this.store.selectSignal(selectTotalApplied);
  
  filterStatus = signal<'all' | 'en_attente' | 'accepté' | 'refusé'>('all');
  
  // stats
  stats = computed(() => {
    const apps = this.applications();
    return {
      total: this.totalApplied(),
      enAttente: apps.filter(a => a.status === 'en_attente').length,
      accepte: apps.filter(a => a.status === 'accepté').length,
      refuse: apps.filter(a => a.status === 'refusé').length
    };
  });
  
  // filter
  filteredApplications = computed(() => {
    const apps = this.applications();
    const filter = this.filterStatus();
    
    if (filter === 'all') {
      return apps;
    }
    
    return apps.filter(app => app.status === filter);
  });
  
  ngOnInit(): void {
    this.store.dispatch(ApplicationActions.loadApplications({ page: 1 }));
    
    // Listen for success actions
    this.actions$.pipe(
      ofType(ApplicationActions.deleteApplicationSuccess)
    ).subscribe(() => {
      this.successMessage.set('Candidature supprimée avec succès');
      setTimeout(() => this.successMessage.set(''), 2000);
    });
  }
  
  onFilterChange(event: Event): void {
    const value = (event.target as HTMLSelectElement).value as 'all' | 'en_attente' | 'accepté' | 'refusé';
    this.filterStatus.set(value);
  }
  
  onStatusChange(applicationId: string, newStatus: 'en_attente' | 'accepté' | 'refusé'): void {
    this.store.dispatch(ApplicationActions.updateApplicationStatus({ applicationId, newSatus: newStatus }));
  }
  
  onNotesBlur(applicationId: string, notes: string): void {
    if(notes.length > 0){
      this.store.dispatch(ApplicationActions.updateApplicationNotes({ applicationId, notes: notes.trim() }) );
    }
  }
  
  deleteApplication(applicationId: string): void {
    this.applicationToDelete.set(applicationId);
    this.showDeleteDialog.set(true);
  }

  confirmDelete(): void {
    const appId = this.applicationToDelete();
    if (appId) {
      this.store.dispatch(ApplicationActions.deleteApplication({ applicationId: appId }));
    }
    this.showDeleteDialog.set(false);
    this.applicationToDelete.set(null);
  }

  cancelDelete(): void {
    this.showDeleteDialog.set(false);
    this.applicationToDelete.set(null);
  }

  onPageChange(page: number): void {
    this.store.dispatch(ApplicationActions.loadApplications({ page }));
  }
}
