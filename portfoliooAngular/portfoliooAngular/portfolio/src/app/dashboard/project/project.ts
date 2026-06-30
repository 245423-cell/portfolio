import { Component, OnInit } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';

import { ProjectService } from '../../core/services/project.service';
import { Project as ProjectModel } from '../../core/models/project';

@Component({
  selector: 'app-project',
  imports: [ReactiveFormsModule],
  templateUrl: './project.html',
  styleUrl: './project.css',
})
export class Project implements OnInit {

  constructor(private _projectService: ProjectService) {}

  myForm!: FormGroup;

  projectsData: ProjectModel[] = [];

  projectId: string = '';

  ngOnInit(): void {

    this.myForm = new FormGroup({

      projectName: new FormControl('', Validators.required),

      description: new FormControl('', Validators.required),

      image: new FormControl('', Validators.required),

      github: new FormControl('', Validators.required),

      liveDemo: new FormControl(''),

      technologies: new FormControl('', Validators.required),

    });

    this.getProjects();

  }

  getProjects() {

    this._projectService.getProjects().subscribe((data: ProjectModel[]) => {

      console.log(data);

      this.projectsData = data;

    });

  }

  editProject(project: ProjectModel) {

    this.projectId = project._id!;

    this.myForm.patchValue({

      projectName: project.projectName,

      description: project.description,

      image: project.image,

      github: project.github,

      liveDemo: project.liveDemo,

      technologies: project.technologies.join(',')

    });

  }

  onSubmit() {

    const body = {

      ...this.myForm.value,

      technologies: this.myForm.value.technologies.split(',')

    };

    if (this.projectId == '') {

      this._projectService.addProject(body as ProjectModel).subscribe(data => {

        console.log(data);

        alert("Project Added Successfully");

        this.getProjects();

        this.myForm.reset();

      });

    }

    else {

      this._projectService.updateProject(this.projectId, body as ProjectModel).subscribe(data => {

        console.log(data);

        alert("Project Updated Successfully");

        this.getProjects();

        this.myForm.reset();

        this.projectId = '';

      });

    }

  }

  deleteProject(id: string) {

    this._projectService.deleteProject(id).subscribe(data => {

      console.log(data);

      alert("Project Deleted Successfully");

      this.getProjects();

    });

  }

}