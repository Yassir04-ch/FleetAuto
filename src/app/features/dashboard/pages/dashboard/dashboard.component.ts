import {Component, computed, OnInit, signal} from '@angular/core';
import {Vehicle} from '../../../../core/models/vehicle.model';
import {VehicleService} from '../../../../core/services/vehicle.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit{
  vehicles = signal<Vehicle[]>([]);
  totalVehicles = computed(()=>this.vehicles().length);
  availableVehicles = computed(()=>this.vehicles().filter(v => v.available).length);
  rentedVehicles = computed(()=>this.vehicles().filter(v=> !v.available).length);

  averageDailyRate = computed(() =>{
    const vehicles = this.vehicles();
    if(vehicles.length === 0){
      return 0;
    }
    const total = vehicles.reduce((sum,vehicle)=>sum + vehicle.pricePerDay,0);
    return total/vehicles.length;
  });

  categoryCount = computed(()=>{
    const distribution =new Map<String , number>();
    this.vehicles().forEach(v =>{
      const category = v.category;
      distribution.set(category,(distribution.get(category) || 0)+1);
    })
    return distribution;
  })

  potentialDailyRevenue = computed(()=>this.vehicles().filter(v => !v.available)
              .reduce((sum,vehicle)=>sum +vehicle.pricePerDay,0));

  constructor(private vehicleService :VehicleService) {
  }

    ngOnInit(): void {
      this.vehicleService.getVehicles().subscribe({
        next:(data) =>{
          this.vehicles.set(data);
        }
      })
    }

}
