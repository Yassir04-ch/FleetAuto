import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {Vehicle} from '../models/vehicle.model';
import {inject, Injectable} from '@angular/core';
@Injectable({
  providedIn :'root'
})
export class VehicleService {
  private http = inject(HttpClient);

  private apiUrl = 'http://localhost:3000/vehicles';

  getVehicles(): Observable<Vehicle[]> {
    return this.http.get<Vehicle[]>(this.apiUrl);
  }

  getVehicleById(id: number): Observable<Vehicle> {
    return this.http.get<Vehicle>(`${this.apiUrl}/${id}`);
  }

  addVehicle(vehicle: Vehicle):Observable<Vehicle>{
    return this.http.post<Vehicle>(this.apiUrl,vehicle)
  }

  updateVehicle(id:number , vehicle:Vehicle):Observable<Vehicle>{
    return this.http.put<Vehicle>(`${this.apiUrl}/${id}`,vehicle);
  }
  deleteVehicle(id: number):Observable<void>{
    return this.http.delete<void>(`${this.apiUrl}/${id}`)
  }
  toggleAvailability(id:number,available:boolean) : Observable<Vehicle>{
    return this.http.patch<Vehicle>(`${this.apiUrl}/${id}`,{available});
  }
}
