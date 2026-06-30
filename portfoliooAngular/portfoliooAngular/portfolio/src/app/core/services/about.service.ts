import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { About } from '../models/about';

@Injectable({
  providedIn: 'root'
})
export class AboutService {

  constructor(private http: HttpClient) {}

  getAbout() {
    return this.http.get<About[]>('http://localhost:3000/about');
  }

  addAbout(data: About) {
    return this.http.post('http://localhost:3000/about', data);
  }

  updateAbout(id: string, data: About) {
    return this.http.put(`http://localhost:3000/about/${id}`, data);
  }

  deleteAbout(id: string) {
    return this.http.delete(`http://localhost:3000/about/${id}`);
  }

}