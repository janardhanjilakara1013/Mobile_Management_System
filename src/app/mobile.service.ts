import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class MobileService {
  private apiUrl = 'http://localhost:3000/api/mobiles';

  constructor(private http: HttpClient) { }

  getMobiles(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  addMobile(mobile: any): Observable<any> {
    return this.http.post<any>(this.apiUrl, mobile);
  }

  updateMobile(id: number, mobile: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/${id}`, mobile);
  }

  deleteMobile(id: number): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/${id}`);
  }
}
