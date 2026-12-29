import {Component, Input} from '@angular/core';
import {Vehicle} from '../../../../core/models/vehicle.model';

@Component({
  selector: 'app-vehicle-card',
  standalone: false,
  templateUrl: './vehicle-card.component.html',
  styleUrl: './vehicle-card.component.css'
})
export class VehicleCardComponent {
  @Input() vehicle! : Vehicle;
}
