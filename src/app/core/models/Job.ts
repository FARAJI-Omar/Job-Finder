export interface Job {
    id: string; 
    title: string;
    company: {display_name: string};
    location: {display_name: string};
    description: string;
    redirect_url: string;
    salary_min?: number;
    salary_max?: number;
    created?: string;

    apiSource?: string;
    isFavorite?: boolean;
    isApplied?: boolean;
}