import { Component, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { CertificationService } from '../../core/services/certification.service';
import { Certification as CertificationModel } from '../../core/models/certification';

@Component({
  selector: 'app-certification',
  imports: [DatePipe],
  templateUrl: './certification.html',
  styleUrl: './certification.css',
})
export class Certification implements OnInit {

certificationsData!: CertificationModel[];

  constructor(private certificationService: CertificationService) {}

  ngOnInit(): void {

    console.log("Certification Component");

    this.certificationService.getCertifications().subscribe((data: any) => {

      console.log(data);

      this.certificationsData = data;

    });

  }

}