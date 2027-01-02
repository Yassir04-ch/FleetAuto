import { Routes } from '@angular/router';
import {VehicleListComponent} from './features/vehicles/pages/vehicle-list/vehicle-list.component';
import {VehicleDetailComponent} from './features/vehicles/pages/vehicle-detail/vehicle-detail.component';
import {VehicleFormComponent} from './features/vehicles/pages/vehicle-form/vehicle-form.component';

export const routes: Routes = [
  {
    path:'vehicles',
    component : VehicleListComponent
  },
  { path: 'vehicles/new',
    component: VehicleFormComponent
  },
  { path: 'vehicles/:id/edit',
    component: VehicleFormComponent
  },
  {
    path:'vehicles/:id',
    component: VehicleDetailComponent
  },
  {
    path:'dashboard',
    loadComponent:()=>
      import('./features/dashboard/pages/dashboard/dashboard.component')
        .then(m=>m.DashboardComponent)
  }
];
