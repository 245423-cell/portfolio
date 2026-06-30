
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Home } from '../models/home';

@Injectable({
  providedIn: 'root'
})
export class HomeService {

  constructor(private http: HttpClient) {}

  getHome() {
    return this.http.get<Home[]>('http://localhost:3000/home');
  }

  updateHome(id: string, data: Home) {
    return this.http.put(`http://localhost:3000/home/${id}`, data);
  }

}

