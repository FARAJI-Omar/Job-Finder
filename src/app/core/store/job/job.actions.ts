import { createAction, emptyProps, props } from "@ngrx/store";
import { Job } from "../../models/Job";
import { Application } from "../../models/Application";




// job search (external api)
// triggered by search bar or initial page load

export const loadJobs = createAction(
    '[Jobs] Load Jobs',
    props<{ keyword?: string, location?: string, sortBy?: string }>()
);

export const loadJobsSuccess = createAction(
    '[Jobs] Load Jobs Success',
    props<{ jobs: Job[] }>()
);

export const loadJobsFailure = createAction(
    '[Jobs] Load Jobs Failure',
    props<{ error: string }>()
);

// sort actions
export const setSort = createAction(
    '[Jobs] Set Sort',
    props<{ sortBy: string }>()
);


// favorites actiopns (json server)

export const loadFavorites = createAction(
    '[Jobs] Load Favorites',
    emptyProps
);

export const loadFavoritesSuccess = createAction(
    '[Jobs] Load Favorites Success',
    props<{ favorites: Job[] }>()
);

export const loadFavoritesFailure = createAction(
    '[Jobs] Load Favorites Failure',
    props<{ error: string }>()
);

export const toggleFavorite = createAction(
    '[Jobs] Toggle Favorite', 
    props<{ job: Job }>()
);

export const toggleFavoriteSuccess = createAction(
    '[Jobs] Toggle Favorite Success', 
    props<{ job: Job }>()
);


export const toggleFavoriteFailure = createAction(
  '[Jobs] Toggle Favorite Failure', 
  props<{ error: string }>()
);




// applications actions (json server)

export const loadApplications = createAction(
    '[Jobs] Load Applications',
    emptyProps
)

export const loadApplicationsSuccess = createAction(
    '[Jobs] Load Applications Success',
    props<{ applications: Application[] }>()
)

export const loadApplicationsFailure = createAction(
    '[Jobs] Load Applications Failure',
    props<{ error: string }>()
)

export const applyToJob = createAction(
    '[Jobs] Apply To Job',
    props<{ job: Job, notes?: string }>()
)

export const applyToJobSuccess = createAction(
    '[Jobs] Apply To Job Success',
    props<{ application: Application }>()
)

export const applyToJobFailure = createAction(
    '[Jobs] Apply To Job Success',
    props<{ error: string }>()
)

export const updateApplicationStatus = createAction(
    '[Jobs] Update Application Status',
    props<{ applicationId: string, newSatus: 'en_attente' | 'accepté' | 'refusé' }>()
);

export const updateApplicationNotes = createAction(
    '[Jobs] Update Application Notes',
    props<{ applicationId: string, notes: string }>()
);

export const updateApplicationSuccess = createAction(
    '[Jobs] Update Application Success',
    props<{ application: Application }>()
);

export const updateApplicationFailure = createAction(
    '[Jobs] Update Application Failure',
    props<{ error: string }>()
);

export const deleteApplication = createAction(
    '[Jobs] Delete Application',
    props<{ applicationId: string }>()
);

export const deleteApplicationSuccess = createAction(
    '[Jobs] Delete Application Success',
    props<{ applicationId: string }>()
);

export const deleteApplicationFailure = createAction(
    '[Jobs] Delete Application Failure',
    props<{ error: string }>()
);
