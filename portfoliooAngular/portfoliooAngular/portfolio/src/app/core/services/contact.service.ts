import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Contact } from '../models/contact';

@Injectable({
  providedIn: 'root'
})
export class ContactService {

  constructor(private http: HttpClient) {}

  getContacts() {
    return this.http.get<Contact[]>('http://localhost:3000/contact');
  }

  updateContact(id: string, data: Contact) {
    return this.http.put(`http://localhost:3000/contact/${id}`, data);
  }

}