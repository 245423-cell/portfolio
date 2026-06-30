import { Component, OnInit } from '@angular/core';
import { ProjectService } from '../../core/services/project.service';
import { Project as ProjectModel } from '../../core/models/project';

@Component({
  selector: 'app-project',
  imports: [],
  templateUrl: './project.html',
  styleUrl: './project.css',
})
export class Project implements OnInit {

projectsData!: ProjectModel[];

  constructor(private projectService: ProjectService) {}

  ngOnInit(): void {

    console.log("Project Component");

    this.projectService.getProjects().subscribe((data: any) => {

      console.log(data);

      this.projectsData = data;

    });

  }

}