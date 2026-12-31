import {NgModule} from '@angular/core';
import {BrowserModule} from '@angular/platform-browser';
import {RouterModule} from '@angular/router';
import {AppComponent} from './app.component';
import {VehicleListComponent} from './features/vehicles/pages/vehicle-list/vehicle-list.component';
import {routes} from './app.routes';
import {provideHttpClient} from '@angular/common/http';
import {NavbarComponent} from './shared/components/navbar/navbar.component';
import {VehicleCardComponent} from './features/vehicles/components/vehicle-card/vehicle-card.component';
import {VehicleDetailComponent} from './features/vehicles/pages/vehicle-detail/vehicle-detail.component';
import {FormsModule} from '@angular/forms';
import {VehicleFormComponent} from './features/vehicles/pages/vehicle-form/vehicle-form.component';
import {ReactiveFormsModule} from '@angular/forms';

@NgModule({
  declarations:[AppComponent,VehicleListComponent ,
    NavbarComponent , VehicleCardComponent,
    VehicleDetailComponent , VehicleFormComponent],
  imports:[BrowserModule , RouterModule.forRoot(routes),
    FormsModule , ReactiveFormsModule],
  providers: [provideHttpClient()],
  bootstrap: [AppComponent]
})
export class AppModule{}
