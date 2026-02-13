// USA Jobs API Response
export interface UsaJobsResponse {
  SearchResult: {
    SearchResultCount: number;
    SearchResultCountAll: number;
    SearchResultItems: UsaJobsItem[];
  };
}

export interface UsaJobsItem {
  MatchedObjectId: string;
  MatchedObjectDescriptor: 
    {
        PositionTitle: string;
        OrganizationName: string;
        PositionLocationDisplay: string;
        PublicationStartDate: string;
        PositionURI: string;
        QualificationSummary: string;
        PositionRemuneration: 
        {
            MinimumRange: string;
            MaximumRange: string;
            Description: string;
        }[];    
        UserArea: 
        {
            Details: 
            {
                JobSummary: string;
            };
        };
    };
}

// Job Search Result
export interface JobSearchResult {
  jobs: Job[];
  totalCount: number;
}

// Job Model
export interface Job {
    id: string; 
    title: string;
    company: string;
    location: string;
    date: string;
    description: string;
    minSalary?: string;
    maxSalary?: string;
    url: string;
    QualificationSummary?: string;

    apiSource?: string;
    isFavorite?: boolean;
    isApplied?: boolean;
}