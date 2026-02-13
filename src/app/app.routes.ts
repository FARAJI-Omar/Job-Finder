import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { Login } from './core/features/auth/login/login';
import { GuestGuard } from './core/guards/guest.guard';
import { Register } from './core/features/auth/register/register';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'jobs',
        pathMatch: 'full',
    },
    {
        path: 'jobs',
        loadComponent: () => import('./core/features/job/job-list/job-list').then(m => m.JobList),
    },
    {
        path: 'login',
        component: Login,
        canActivate: [GuestGuard]
    },
    {
        path: 'register',
        component: Register,
        canActivate: [GuestGuard]
    },
    {
        path: 'user',
        loadComponent: () => import('./core/features/user/layout/layout').then(m => m.Layout),
        canActivate: [authGuard],
        children: [
            { path: '', redirectTo: 'profile', pathMatch: 'full' },
            {
                path: 'profile',
                loadComponent: () => import('./core/features/user/profile/profile').then(m => m.Profile),
            },
            {
                path: 'favorites',
                loadComponent: () => import('./core/features/user/favorites/favorites').then(m => m.Favorites),
            },
            {
                path: 'applications',
                loadComponent: () => import('./core/features/user/applications/applications').then(m => m.Applications),
            },
        ],
    },
    {
        path: '**',
        redirectTo: 'jobs',
    },
];
