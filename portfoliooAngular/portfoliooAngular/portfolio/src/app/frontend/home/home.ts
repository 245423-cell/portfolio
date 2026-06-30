import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HomeService } from '../../core/services/home.service';
import { Home as HomeModel } from '../../core/models/home';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {

  homeData!: HomeModel;

  constructor(private homeService: HomeService) {}

  ngOnInit(): void {

    console.log("Home Component");

    this.homeService.getHome().subscribe((data: any) => {

      this.homeData = data[0];

      console.log(this.homeData);

    });

  }

}