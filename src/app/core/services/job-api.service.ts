import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { Job, UsaJobsResponse} from '../models/Job';
import { mapUsaJobsItemToJob } from '../utils/job.mapper';
import { env } from '../../../env';

export interface JobSearchResult {
    jobs: Job[];
    totalResults: number;
}

@Injectable({ providedIn: 'root'})
export class JobApiService {
    private readonly baseUrl = env.base_url;
    private readonly apiKey = env.api_key;

    private http = inject(HttpClient);

    getJobs(keyword: string = '', location:string = '', sortBy: string = 'newest', page: number = 1): Observable<JobSearchResult> {
        const headers = new HttpHeaders()
        .set('Authorization-Key', this.apiKey);

        let params = new HttpParams()
        .set('Page', page)
        .set('ResultsPerPage', 10)
        
        // sorting 
        if (sortBy === 'newest') {
            params = params.set('SortField', 'startdate').set('SortDirection', 'Desc');
        } else if (sortBy === 'oldest') {
            params = params.set('SortField', 'startdate').set('SortDirection', 'Asc');
        }


        if(keyword){
            params = params.set('Keyword', keyword)
        }

        if(location){
            params = params.set('LocationName', location)
        }

        return this.http.get<UsaJobsResponse>(this.baseUrl, {headers, params}).pipe(
            map(response => {
                const items = response.SearchResult?.SearchResultItems ?? [];
                const totalResults = response.SearchResult?.SearchResultCountAll ?? 0;
                return {
                    jobs: items.map(item => mapUsaJobsItemToJob(item)),
                    totalResults
                };
            })
        )
    }

    
}