import { Component } from '@angular/core';
import { CountryService } from '../country.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-world-map',
  standalone:true,
  imports: [CommonModule],
  templateUrl: './world-map.component.html',
  styleUrls: ['./world-map.component.css']
})
export class WorldMapComponent {
  selectedCountry: string = '';
  countryInfo: any = null;

  constructor(private countryService: CountryService) {}

  onCountrySelected(code: string) {
    this.selectedCountry = `Country code selected: ${code}`;

    this.countryService.getCountryData(code.toLowerCase()).subscribe(
      (data) => {
        if (data && data[1] && data[1][0]) {
          const country = data[1][0];
          this.countryInfo = {
            name: country.name,
            capital: country.capitalCity,
            region: country.region.value,
            income: country.incomeLevel.value,
            longitude: country.longitude,
            latitude: country.latitude
          };
        } else {
          this.countryInfo = null;
        }
      },
      (error) => {
        console.error('API Error:', error);
        this.countryInfo = null;
      }
    );
  }
}
