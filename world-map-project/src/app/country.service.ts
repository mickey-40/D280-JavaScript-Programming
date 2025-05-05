import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CountryService {

  constructor(private http: HttpClient) { }

  getCountryData(code: string): Observable<any> {
    // World Bank API endpoint
    const url = `https://api.worldbank.org/v2/country/${code}?format=json`;
    return this.http.get<any>(url);
  }
}
