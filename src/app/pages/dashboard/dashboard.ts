import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class DashboardComponent implements OnInit {

  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:3001';
  private cdr = inject(ChangeDetectorRef);

  vehicles: any[] = [];
  selectedVehicle: any = null;

  vinInput: string = '';
  vinData: any = null;

  menuAberto = false;
  
  toggleMenu() {
    this.menuAberto = !this.menuAberto;
  }

  
  fecharMenu() {
    this.menuAberto = false;
  }
  
  
  private vinMapping: { [key: number]: string } = {
    1: '2FRHDUYS2Y63NHD22454', 
    2: '2RFAASDY54E4HDU34874', 
    3: '2FRHDUYS2Y63NHD22455', 
    4: '2RFAASDY54E4HDU34875'  
  };

  ngOnInit(): void {
    this.fetchVehicles();
  }

  fetchVehicles(): void {
    this.http.get<{ vehicles: any[] }>(`${this.apiUrl}/vehicles`).subscribe({
      next: (response) => {
        this.vehicles = response.vehicles;

        if (this.vehicles.length > 0) {
          this.selectedVehicle = this.vehicles[0];
          this.autoFetchVinData(this.selectedVehicle.id);
        }

        this.cdr.detectChanges();
      },
      error: (err) => console.error('Erro ao buscar veículos.', err)
    });
  }

  onVehicleChange(event: any): void {
    const modelName = event.target.value;
    this.selectedVehicle = this.vehicles.find(v => v.vehicle === modelName);

    if (this.selectedVehicle) {
      
      this.autoFetchVinData(this.selectedVehicle.id);
    }
  }

  
  autoFetchVinData(vehicleId: number): void {
    const correctVin = this.vinMapping[vehicleId] || '';
    this.vinInput = correctVin; 
    this.searchVin();           
  }

  searchVin(): void {
    if (!this.vinInput) {
      this.vinData = null;
      return;
    }

    this.http.post<any>(`${this.apiUrl}/vehicleData`, { vin: this.vinInput }).subscribe({
      next: (response) => {
        this.vinData = response;
      },
      error: (err) => {
        console.error('VIN não encontrado no banco de dados:', err);
        this.vinData = null;
      }
    });
  }
}