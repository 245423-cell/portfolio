import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Certification } from '../models/certification';

@Injectable({
  providedIn: 'root'
})
export class CertificationService {

  constructor(private http: HttpClient) {}

  getCertifications() {
    return this.http.get<Certification[]>('http://localhost:3000/certification');
  }

  addCertification(data: Certification) {
    return this.http.post('http://localhost:3000/certification', data);
  }

  updateCertification(id: string, data: Certification) {
    return this.http.put(`http://localhost:3000/certification/${id}`, data);
  }

  deleteCertification(id: string) {
    return this.http.delete(`http://localhost:3000/certification/${id}`);
  }

}