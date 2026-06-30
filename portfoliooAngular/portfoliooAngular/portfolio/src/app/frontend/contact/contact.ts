import { Component, OnInit } from '@angular/core';
import { ContactService } from '../../core/services/contact.service';
import { Contact as ContactModel } from '../../core/models/contact';

@Component({
  selector: 'app-contact',
  imports: [],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact implements OnInit {

contactsData!: ContactModel[];

  constructor(private contactService: ContactService) {}

  ngOnInit(): void {

    console.log("Contact Component");

    this.contactService.getContacts().subscribe((data: any) => {

      console.log(data);

      this.contactsData = data;

    });

  }

}