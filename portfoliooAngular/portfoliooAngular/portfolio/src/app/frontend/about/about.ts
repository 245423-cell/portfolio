import { Component, OnInit } from '@angular/core';
import { AboutService } from '../../core/services/about.service';
import { About as AboutModel } from '../../core/models/about';

@Component({
  selector: 'app-about',
  imports: [],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About implements OnInit {

  aboutData!: AboutModel;

  constructor(private _aboutService: AboutService) {}

  ngOnInit(): void {

    this._aboutService.getAbout().subscribe((data: AboutModel[]) => {

      console.log(data);

      if (data.length > 0) {

        this.aboutData = data[0];

      }

    });

  }

}