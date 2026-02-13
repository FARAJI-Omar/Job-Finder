import { Component, inject, OnInit } from '@angular/core';
import { Layout } from "../layout/layout";
import { SearchBar } from "../search-bar/search-bar";
import { FilterJobs } from "../filter-jobs/filter-jobs";
import { JobCard } from "../../../shared/components/job-card/job-card";
import { Store } from '@ngrx/store';
import * as JobActions from '../../../store/job/job.actions';
import { selectIsLoading, selectMappedSearchResults } from '../../../store/job/job.selectors';
import { Loader } from "../../../shared/components/loader/loader";

@Component({
  selector: 'app-job-list',
  imports: [Layout, SearchBar, FilterJobs, JobCard, Loader],
  templateUrl: './job-list.html',
})
export class JobList implements OnInit {
  private store = inject(Store);

  jobs$ = this.store.selectSignal(selectMappedSearchResults);
  isloading = this.store.selectSignal(selectIsLoading);
  
  ngOnInit() {
    if (this.jobs$().length === 0) {
      this.store.dispatch(JobActions.loadJobs({}));
      this.store.dispatch(JobActions.loadFavorites());
      this.store.dispatch(JobActions.loadApplications());
    }
  }
}
