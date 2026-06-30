import { Component, OnInit } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';

import { AboutService } from '../../core/services/about.service';
import { About as AboutModel } from '../../core/models/about';

@Component({
  selector: 'app-about',
  imports: [ReactiveFormsModule],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About implements OnInit {

  constructor(private _aboutService: AboutService) {}

  myForm!: FormGroup;

  aboutsData: AboutModel[] = [];

  aboutId: string = '';

  ngOnInit(): void {

    this.myForm = new FormGroup({

      title: new FormControl('', Validators.required),

      description: new FormControl('', Validators.required),

      experience: new FormControl('', Validators.required),

    });

    this.getAbout();

  }

  getAbout() {

    this._aboutService.getAbout().subscribe((data: AboutModel[]) => {

      console.log(data);

      this.aboutsData = data;

    });

  }

  editAbout(about: AboutModel) {

    this.aboutId = about._id!;

    this.myForm.patchValue({

      title: about.title,

      description: about.description,

      experience: about.experience,

    });

  }

  onSubmit() {

    if (this.aboutId == '') {

      this._aboutService.addAbout(this.myForm.value as AboutModel).subscribe(data => {

        console.log(data);

        alert("About Added Successfully");

        this.getAbout();

        this.myForm.reset();

      });

    }

    else {

      this._aboutService.updateAbout(
        this.aboutId,
        this.myForm.value as AboutModel
      ).subscribe(data => {

        console.log(data);

        alert("About Updated Successfully");

        this.getAbout();

        this.myForm.reset();

        this.aboutId = '';

      });

    }

  }

  deleteAbout(id: string) {

    this._aboutService.deleteAbout(id).subscribe(data => {

      console.log(data);

      alert("About Deleted Successfully");

      this.getAbout();

    });

  }

}