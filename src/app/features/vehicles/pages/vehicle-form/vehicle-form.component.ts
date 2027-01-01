import { Component , OnInit } from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {Router} from '@angular/router';
import {VehicleService} from '../../../../core/services/vehicle.service';
import {Vehicle} from '../../../../core/models/vehicle.model';
import {ActivatedRoute} from '@angular/router';

@Component({
  selector: 'app-vehicle-form',
  standalone: false,
  templateUrl: './vehicle-form.component.html',
  styleUrl: './vehicle-form.component.css'
})
export class VehicleFormComponent implements OnInit{
  constructor(private router:Router , private vehicleService : VehicleService,private activRoute:ActivatedRoute) {
  }
  isEditMode: boolean = false;

  vehicleForm = new FormGroup({
    brand:new FormControl('',Validators.required),
    model: new FormControl('', Validators.required),
    category: new FormControl('', Validators.required),
    year: new FormControl(2026,[ Validators.required ,Validators.min(2000),Validators.max(2027)]),
    plateNumber: new FormControl('', [Validators.required, Validators.pattern(/^[0-9]{1,5}-[A-Z]-[0-9]{1,2}$/)]),
    pricePerDay: new FormControl(0,[ Validators.required , Validators.min(0.01)]),
    mileage: new FormControl(0, [Validators.required, Validators.min(0)]),
    available: new FormControl(true),
    image: new FormControl('', Validators.required)
  })

  onSubmit(): void {
    if (this.vehicleForm.valid) {
      const vehicle = this.vehicleForm.value as Vehicle;

      const id = this.activRoute.snapshot.paramMap.get('id');

      if (id) {
        this.vehicleService.updateVehicle(Number(id), vehicle).subscribe({
          next: () => {
            alert('Véhicule modifié avec succès');
            this.router.navigate(['/vehicles']);
          },
          error: () => {
            alert('Erreur lors de la modification du véhicule');
          }
        });
      } else {
        this.vehicleService.addVehicle(vehicle).subscribe({
          next: () => {
            alert('Véhicule ajouté avec succès');
            this.router.navigate(['/vehicles']);
          },
          error: () => {
            alert('Erreur lors de l’ajout du véhicule');
          }
        });
      }
    }
  }

  ngOnInit(): void {
    const id = this.activRoute.snapshot.paramMap.get('id');

    if (id) {
      this.isEditMode = true;
      this.vehicleService.getVehicleById(Number(id)).subscribe({
        next: (data) => {
          this.vehicleForm.patchValue(data);
        }
      });
    }
  }
}
