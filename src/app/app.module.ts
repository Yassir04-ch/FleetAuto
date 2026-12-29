import {NgModule} from '@angular/core';
import {BrowserModule} from '@angular/platform-browser';
import {RouterModule} from '@angular/router';
import {AppComponent} from './app.component';
import {VehicleListComponent} from './features/vehicles/pages/vehicle-list/vehicle-list.component';
import {routes} from './app.routes';
import {provideHttpClient} from '@angular/common/http';
import {NavbarComponent} from './shared/components/navbar/navbar.component';

@NgModule({
  declarations:[AppComponent,VehicleListComponent , NavbarComponent],
  imports:[BrowserModule , RouterModule.forRoot(routes)],
  providers: [provideHttpClient()],
  bootstrap: [AppComponent]
})
export class AppModule{}
