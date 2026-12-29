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
    ngOnInit(): void {
        throw new Error("Method not implemented.");
    }
}
