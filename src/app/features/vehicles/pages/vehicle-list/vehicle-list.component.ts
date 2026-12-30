import { Component, OnInit } from '@angular/core';
import {VehicleService} from '../../../../core/services/vehicle.service';
import {Vehicle} from '../../../../core/models/vehicle.model';

@Component({
  selector: 'app-vehicle-list',
  standalone:false,
  templateUrl: './vehicle-list.component.html',
  styleUrl: './vehicle-list.component.css'
})
export class VehicleListComponent implements OnInit{
  vehicles: Vehicle[] = [];
  loading = false;
  errur = '';
  constructor(private vehicleService: VehicleService) {}
    ngOnInit(): void {
    this.loading = true;
    this.errur = '';
      this.vehicleService.getVehicles().subscribe({
        next: (data) => {
          this.vehicles = data;
          this.loading = false;
        },
        error:()=>{
          this.errur = 'Erreur lors du chargement des véhicules';
          this.loading = false;
        }
      })
    }
}
