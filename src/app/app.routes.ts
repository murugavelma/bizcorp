import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path:'',
        loadComponent: () => import('./features/home/home.component').then(m => m.Home)
    },
    {
        path:'about',
        loadComponent: () => import('./features/about/about.component').then(m => m.About)
    },
    {
        path:'services',
        loadComponent: () => import('./features/services/services.component').then(m => m.Services)
    },
    {
        path:'contact',
        loadComponent: () => import('./features/contact/contact.component').then(m => m.Contact)
    },
    {
        path:'**',
        redirectTo:''
    }
];
