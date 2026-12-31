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
  searchTerm = '';
  selectedCategory = '';
  selectedAvailability = '';
  selectedSort = '';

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

    get filteredVehicles():Vehicle[] {
      return this.vehicles.filter(vehicle=>
        (
          vehicle.brand.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
          vehicle.model.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
          vehicle.plateNumber.toLowerCase().includes(this.searchTerm.toLowerCase())
          ) && (this.selectedCategory === '' || vehicle.category === this.selectedCategory)
            && (this.selectedAvailability === '' || String(vehicle.available) === this.selectedAvailability)
      ).sort((a,b) => {
        switch (this.selectedSort){
          case 'priceAsc':
            return a.pricePerDay - b.pricePerDay
          case 'priceDesc':
            return b.pricePerDay - a.pricePerDay
          case 'yearAsc' :
            return a.year - b.year
          case 'yearDesc':
            return b.year - a.year
          default:
            return 0
        }
      })
    }

  resetFilters(): void {
    this.searchTerm = '';
    this.selectedCategory = '';
    this.selectedAvailability = '';
    this.selectedSort = '';
  }
}

