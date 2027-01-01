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
    const confirmed = confirm('Voulez-vous vraiment supprimer ce véhicule ?');
    if(confirmed){
      this.vehicleService.deleteVehicle(this.vehicle.id).subscribe({
        next:()=>{
          console.log('vehicule supprimé')
        }
      });
    }
  }

  toggleAvailability():void{
    const newAvailability = !this.vehicle.available;
    this.vehicleService.toggleAvailability(this.vehicle.id , newAvailability).subscribe({
      next : (up) =>{
        this.vehicle.available = up.available;
      }
    });
  }
}

