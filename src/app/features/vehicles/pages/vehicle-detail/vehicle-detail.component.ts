import {Component, signal , computed} from '@angular/core';
import {Vehicle} from '../../../../core/models/vehicle.model';
import {ActivatedRoute} from '@angular/router';
import {OnInit} from '@angular/core';
import {VehicleService} from '../../../../core/services/vehicle.service';

@Component({
  selector: 'app-vehicle-detail',
  standalone : false,
  templateUrl: './vehicle-detail.component.html',
  styleUrl: './vehicle-detail.component.css'
})
export class VehicleDetailComponent implements OnInit{

  vehicle? :Vehicle;
  numberDays = signal(1);
  pricePerDay = signal(0);

  totalCost = computed(()=>{
    return this.numberDays() * this.pricePerDay();
  });

  constructor(private route: ActivatedRoute , private vehicleService: VehicleService) {

  }

  ngOnInit(): void {
    const  id : number = Number(this.route.snapshot.paramMap.get('id'));
    this.vehicleService.getVehicleById(id).subscribe({
      next: (data) => {
        this.vehicle = data;
        this.pricePerDay.set(data.pricePerDay);
      }
    });
  }

}
