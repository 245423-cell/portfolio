import { Component, OnInit } from '@angular/core';
import { ServiceService } from '../../core/services/service.service';
import { Service } from '../../core/models/service';

@Component({
  selector: 'app-services',
  imports: [],
  templateUrl: './services.html',
  styleUrl: './services.css',
})
export class Services implements OnInit {

  servicesData!: Service[];

  constructor(private serviceService: ServiceService) {}

  ngOnInit(): void {

    console.log("Services Component");

    this.serviceService.getServices().subscribe((data: any) => {

      console.log(data);

      this.servicesData = data;

    });

  }

}