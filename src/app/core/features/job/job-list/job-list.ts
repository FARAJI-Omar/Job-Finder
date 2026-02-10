import { Component } from '@angular/core';
import { Layout } from "../layout/layout";
import { SearchBar } from "../search-bar/search-bar";
import { FilterJobs } from "../filter-jobs/filter-jobs";
import { JobCard } from "../../../shared/components/job-card/job-card";

@Component({
  selector: 'app-job-list',
  imports: [Layout, SearchBar, FilterJobs, JobCard],
  templateUrl: './job-list.html',
})
export class JobList {

}
