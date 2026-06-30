import { Component, OnInit } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';

import { ContactService } from '../../core/services/contact.service';
import { Contact as ContactModel } from '../../core/models/contact';

@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact implements OnInit {

  constructor(private _contactService: ContactService) {}

  myForm!: FormGroup;

  contactId: string = '';

  ngOnInit(): void {

    this.myForm = new FormGroup({

      name: new FormControl('', Validators.required),

      email: new FormControl('', Validators.required),

      subject: new FormControl('', Validators.required),

      message: new FormControl('', Validators.required),

    });

    this.getContact();

  }

  getContact() {

    this._contactService.getContacts().subscribe((data: ContactModel[]) => {

      console.log(data);

      if (data.length > 0) {

        this.contactId = data[0]._id!;

        this.myForm.patchValue({

          name: data[0].name,

          email: data[0].email,

          subject: data[0].subject,

          message: data[0].message

        });

      }

    });

  }

  onSubmit() {

    console.log(this.myForm.value);

    this._contactService.updateContact(
      this.contactId,
      this.myForm.value as ContactModel
    ).subscribe(data => {

      console.log(data);

      alert("Contact Updated Successfully");

      this.getContact();

    });

  }

}