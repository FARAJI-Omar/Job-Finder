import { Component, inject, OnInit } from '@angular/core';
import { Layout } from "../layout/layout";
import { SearchBar } from "../search-bar/search-bar";
import { FilterJobs } from "../filter-jobs/filter-jobs";
import { JobCard } from "../../../shared/components/job-card/job-card";
import { Store } from '@ngrx/store';
import { NgxSkeletonLoaderComponent } from 'ngx-skeleton-loader';
import { JobSearchService } from '../../../services/job-search.service';
import * as FavoriteActions from '../../../store/favorite/favorite.actions';
import * as ApplicationActions from '../../../store/application/application.actions';

@Component({
  selector: 'app-job-list',
  imports: [Layout, SearchBar, FilterJobs, JobCard, NgxSkeletonLoaderComponent],
  templateUrl: './job-list.html',
})
export class JobList implements OnInit {
  private store = inject(Store);
  jobSearchService = inject(JobSearchService);

  jobs$ = this.jobSearchService.mappedSearchResults;
  isloading = this.jobSearchService.isLoading;
  error = this.jobSearchService.error;
  
  ngOnInit() {
    if (this.jobs$().length === 0) {
      this.jobSearchService.searchJobs();
      this.store.dispatch(FavoriteActions.loadFavorites());
      this.store.dispatch(ApplicationActions.loadApplications());
    }
  }
}
