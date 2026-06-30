import { Component, OnInit } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';

import { ServiceService } from '../../core/services/service.service';
import { Service } from '../../core/models/service';

@Component({
  selector: 'app-services',
  imports: [ReactiveFormsModule],
  templateUrl: './services.html',
  styleUrl: './services.css',
})
export class Services implements OnInit {

  constructor(private _serviceService: ServiceService) {}

  myForm!: FormGroup;

  servicesData: Service[] = [];

  serviceId: string = '';

  ngOnInit(): void {

    this.myForm = new FormGroup({

      title: new FormControl('', Validators.required),

      description: new FormControl('', Validators.required),

      icon: new FormControl('')

    });

    this.getServices();

  }

  getServices() {

    this._serviceService.getServices().subscribe((data: Service[]) => {

      console.log(data);

      this.servicesData = data;

    });

  }

  editService(service: Service) {

    this.serviceId = service._id!;

    this.myForm.patchValue({

      title: service.title,

      description: service.description,

      icon: service.icon

    });

  }

  onSubmit() {

    if (this.serviceId == '') {

      this._serviceService.addService(this.myForm.value as Service).subscribe(data => {

        console.log(data);

        alert("Service Added Successfully");

        this.getServices();

        this.myForm.reset();

      });

    }

    else {

      this._serviceService.updateService(
        this.serviceId,
        this.myForm.value as Service
      ).subscribe(data => {

        console.log(data);

        alert("Service Updated Successfully");

        this.getServices();

        this.myForm.reset();

        this.serviceId = '';

      });

    }

  }
  deleteService(id: string) {

  this._serviceService.deleteService(id).subscribe(data => {

    console.log(data);

    alert("Service Deleted Successfully");

    this.getServices();

  });

}

}