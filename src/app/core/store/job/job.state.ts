import { Application } from "../../models/Application";
import { Job } from "../../models/Job";

export interface JobsState {
    // Data from External API
    searchResults: Job[];

    // Data from JSON Server
    favorites: Job[]; 
    applications: Application[];

    loadingJobs: boolean;
    loadingFavorites: boolean;
    loadingApplications: boolean;
    error: string | null;

    currentSort: string;
}

export const initialJobsState: JobsState = {
    searchResults: [],
    favorites: [],
    applications: [],
    loadingJobs: false,
    loadingFavorites: false,
    loadingApplications: false,
    error: null,

    currentSort: 'newest'
};