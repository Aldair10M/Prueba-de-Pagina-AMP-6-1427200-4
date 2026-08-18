import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        loadComponent: () =>
            import('./page/page').then(
                m => m.Page
            )
    },

    {
        path: '**',
        redirectTo: ''
    }
];