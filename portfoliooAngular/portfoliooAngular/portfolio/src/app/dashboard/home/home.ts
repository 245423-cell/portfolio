import { Component, OnInit } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';

import { HomeService } from '../../core/services/home.service';
import { Home as HomeModel } from '../../core/models/home';

@Component({
  selector: 'app-home',
  imports: [ReactiveFormsModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {

  myForm!: FormGroup;

  homeData: HomeModel[] = [];

  homeId: string = '';

  constructor(private _homeService: HomeService) {}

  ngOnInit(): void {

    this.myForm = new FormGroup({

      welcomeTitle: new FormControl('', Validators.required),

      name: new FormControl('', Validators.required),

      description: new FormControl('', Validators.required),

    });

    this.getHome();

  }

  getHome() {

    this._homeService.getHome().subscribe((data: HomeModel[]) => {

      console.log(data);

      this.homeData = data;

    });

  }

  editHome(home: HomeModel) {

    this.homeId = home._id!;

    this.myForm.patchValue({

      welcomeTitle: home.welcomeTitle,

      name: home.name,

      description: home.description,

    });

  }

  onSubmit() {

    this._homeService.updateHome(
      this.homeId,
      this.myForm.value as HomeModel
    ).subscribe(data => {

      console.log(data);

      alert("Home Updated Successfully");

      this.getHome();

      this.myForm.reset();

      this.homeId = '';

    });

  }

}