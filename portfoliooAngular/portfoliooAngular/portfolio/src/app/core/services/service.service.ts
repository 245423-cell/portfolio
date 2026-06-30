import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Service } from '../models/service';

@Injectable({
  providedIn: 'root'
})
export class ServiceService {

  constructor(private http: HttpClient) {}

  getServices() {
    return this.http.get<Service[]>('http://localhost:3000/services');
  }

  addService(data: Service) {
    return this.http.post('http://localhost:3000/services', data);
  }

  updateService(id: string, data: Service) {
    return this.http.put(`http://localhost:3000/services/${id}`, data);
  }

  deleteService(id: string) {
    return this.http.delete(`http://localhost:3000/services/${id}`);
  }

}