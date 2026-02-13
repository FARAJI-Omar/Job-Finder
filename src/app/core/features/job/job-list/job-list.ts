import { Component, inject, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { Layout } from "../layout/layout";
import { SearchBar } from "../search-bar/search-bar";
import { FilterJobs } from "../filter-jobs/filter-jobs";
import { JobCard } from "../../../shared/components/job-card/job-card";
import { NgxSkeletonLoaderComponent } from 'ngx-skeleton-loader';
import { JobSearchService } from '../../../services/job-search.service';
import { Pagination } from '../../../shared/components/pagination/pagination';
import { AuthService } from '../../../services/auth.service';
import * as FavoriteActions from '../../../store/favorite/favorite.actions';
import * as ApplicationActions from '../../../store/application/application.actions';

@Component({
  selector: 'app-job-list',
  imports: [Layout, SearchBar, FilterJobs, JobCard, NgxSkeletonLoaderComponent, Pagination],
  templateUrl: './job-list.html',
})
export class JobList implements OnInit {
  jobSearchService = inject(JobSearchService);
  private store = inject(Store);
  private authService = inject(AuthService);

  jobs$ = this.jobSearchService.mappedSearchResults;
  isloading = this.jobSearchService.isLoading;
  error = this.jobSearchService.error;
  currentPage = this.jobSearchService.currentPage;
  totalPages = this.jobSearchService.totalPages;
  
  ngOnInit() {
    if (this.jobs$().length === 0) {
      this.jobSearchService.searchJobs();
    }
    
    if (this.authService.currentUser) {
      this.jobSearchService.loadUserData();
    }
  }

  onPageChange(page: number): void {
    this.jobSearchService.goToPage(page);
  }
}
