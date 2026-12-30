import { Routes } from '@angular/router';
import {VehicleListComponent} from './features/vehicles/pages/vehicle-list/vehicle-list.component';
import {VehicleDetailComponent} from './features/vehicles/pages/vehicle-detail/vehicle-detail.component';

export const routes: Routes = [
  {
    path:'vehicles',
    component : VehicleListComponent
  },
  {
    path:'vehicles/:id',
    component: VehicleDetailComponent
  }
];
