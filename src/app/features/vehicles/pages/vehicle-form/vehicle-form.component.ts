import { Component } from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {Router} from '@angular/router';
import {VehicleService} from '../../../../core/services/vehicle.service';
import {Vehicle} from '../../../../core/models/vehicle.model';

@Component({
  selector: 'app-vehicle-form',
  standalone: false,
  templateUrl: './vehicle-form.component.html',
  styleUrl: './vehicle-form.component.css'
})
export class VehicleFormComponent {
  constructor(private router:Router , private vehicleService : VehicleService) {
  }


  vehicleForm = new FormGroup({
    brand:new FormControl('',Validators.required),
    model: new FormControl('', Validators.required),
    category: new FormControl('', Validators.required),
    year: new FormControl(2026, Validators.required),
    plateNumber: new FormControl('', Validators.required),
    pricePerDay: new FormControl(0, Validators.required),
    mileage: new FormControl(0, Validators.required),
    available: new FormControl(true),
    image: new FormControl('', Validators.required)
  })

  onSubmit(): void {
    if (this.vehicleForm.valid) {
      const vehicle = this.vehicleForm.value as Vehicle;

      this.vehicleService.addVehicle(vehicle).subscribe({
        next: () => {
          this.router.navigate(['/vehicles']);
        },
        error: (err) => {
          console.error('Erreur lors de l’ajout du véhicule', err);
        }
      });
    }
  }
}
