import { Component } from '@angular/core';

@Component({
  selector: 'app-world-map',
  templateUrl: './world-map.component.html',
  styleUrls: ['./world-map.component.css']
})
export class WorldMapComponent {
  selectedCountry: string = '';

  onCountrySelected(code: string) {
    this.selectedCountry = `Country code selected: ${code}`;
  }
}
