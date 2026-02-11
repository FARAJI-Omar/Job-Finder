import { Routes } from '@angular/router';
import { Layout } from './core/features/job/layout/layout';
import { JobList } from './core/features/job/job-list/job-list';

export const routes: Routes = [
    {
        path: 'jobs',
        // loadComponent: () => import('./core/features/job/layout/layout').then(m => m.Layout)
        component: JobList
    }
];
