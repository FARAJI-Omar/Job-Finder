import { Application } from "../../models/Application";
import { Job } from "../../models/Job";

export interface JobsState {
    // Data from External API
    searchResults: Job[];

    // Data from JSON Server
    favorites: Job[]; 
    applications: Application[];

    loading: boolean;
    error: string | null;
}

export const initialJobsState: JobsState = {
    searchResults: [],
    favorites: [],
    applications: [],
    loading: false,
    error: null
};