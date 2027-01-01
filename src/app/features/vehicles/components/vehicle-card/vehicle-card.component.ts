import {Component, Input} from '@angular/core';
import {Vehicle} from '../../../../core/models/vehicle.model';
import {VehicleService} from '../../../../core/services/vehicle.service';

@Component({
  selector: 'app-vehicle-card',
  standalone: false,
  templateUrl: './vehicle-card.component.html',
  styleUrl: './vehicle-card.component.css'
})
export class VehicleCardComponent {
  constructor(private vehicleService : VehicleService) {
  }
  @Input() vehicle! : Vehicle;

  delete():void{
    this.vehicleService.deleteVehicle(this.vehicle.id).subscribe({
      next:()=>{
        console.log('vehicule supprimé')
      }
    });
  }
}

