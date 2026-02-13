import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { Job,  UsaJobsResponse} from '../models/Job';
import { mapUsaJobsItemToJob } from '../utils/job.mapper';

import { env } from '../../../env';

@Injectable({ providedIn: 'root'})
export class JobApiService {
    private readonly baseUrl = env.base_url;
    private readonly apiKey = env.api_key;

    private http = inject(HttpClient);

    getJobs(keyword: string = '', location:string = '' ): Observable<Job[]> {
        const headers = new HttpHeaders()
        .set('Authorization-Key', this.apiKey);

        let params = new HttpParams()
        .set('Page', 1)
        .set('ResultsPerPage', 10);

        if(keyword){
            params = params.set('Keyword', keyword)
        }

        if(location){
            params = params.set('LocationName', location)
        }

        return this.http.get<UsaJobsResponse>(this.baseUrl, {headers, params}).pipe(
            map(response => {
                const items = response.SearchResult?.SearchResultItems ?? []
                // Map to internal Job model
                let jobs = items.map(item => mapUsaJobsItemToJob(item));
                // search keywords in title
                if(keyword){
                    jobs = jobs.filter(job => job.title.toLocaleLowerCase().includes(keyword.toLocaleLowerCase()));
                }
                return jobs;
            })
        )
    }

    
}