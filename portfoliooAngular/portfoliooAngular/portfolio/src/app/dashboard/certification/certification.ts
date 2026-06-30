import { Component, OnInit } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';

import { CertificationService } from '../../core/services/certification.service';
import { Certification as CertificationModel } from '../../core/models/certification';

@Component({
  selector: 'app-certification',
  imports: [ReactiveFormsModule],
  templateUrl: './certification.html',
  styleUrl: './certification.css',
})
export class Certification implements OnInit {

  constructor(private _certificationService: CertificationService) {}

  myForm!: FormGroup;

  certificationsData: CertificationModel[] = [];

  certificationId: string = '';

  ngOnInit(): void {

    this.myForm = new FormGroup({

      title: new FormControl('', Validators.required),

      organization: new FormControl('', Validators.required),

      issueDate: new FormControl('', Validators.required),

      certificationLink: new FormControl('', Validators.required),

      image: new FormControl('', Validators.required)

    });

    this.getCertifications();

  }

  getCertifications() {

    this._certificationService.getCertifications().subscribe((data: CertificationModel[]) => {

      console.log(data);

      this.certificationsData = data;

    });

  }

  editCertification(certification: CertificationModel) {

    this.certificationId = certification._id!;

    this.myForm.patchValue({

      title: certification.title,

      organization: certification.organization,

      issueDate: certification.issueDate,

      certificationLink: certification.certificationLink,

      image: certification.image

    });

  }

  onSubmit() {

    if (this.certificationId == '') {

      this._certificationService.addCertification(this.myForm.value as CertificationModel).subscribe(data => {

        console.log(data);

        alert("Certification Added Successfully");

        this.getCertifications();

        this.myForm.reset();

      });

    }

    else {

      this._certificationService.updateCertification(
        this.certificationId,
        this.myForm.value as CertificationModel
      ).subscribe(data => {

        console.log(data);

        alert("Certification Updated Successfully");

        this.getCertifications();

        this.myForm.reset();

        this.certificationId = '';

      });

    }

  }

  deleteCertification(id: string) {

    this._certificationService.deleteCertification(id).subscribe(data => {

      console.log(data);

      alert("Certification Deleted Successfully");

      this.getCertifications();

    });

  }

}