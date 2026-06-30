import { Component, OnInit } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';

import { SkillService } from '../../core/services/skill.service';
import { Skill } from '../../core/models/skill';

@Component({
  selector: 'app-skills',
  imports: [ReactiveFormsModule],
  templateUrl: './skills.html',
  styleUrl: './skills.css',
})
export class Skills implements OnInit {

  constructor(private _skillService: SkillService) {}

  myForm!: FormGroup;

  skillsData: Skill[] = [];

  skillId: string = '';

  ngOnInit(): void {

    this.myForm = new FormGroup({

      skillName: new FormControl('', Validators.required),

      icon: new FormControl('', Validators.required),

    });

    this.getSkills();

  }

  getSkills() {

    this._skillService.getSkills().subscribe((data: Skill[]) => {

      console.log(data);

      this.skillsData = data;

    });

  }

  editSkill(skill: Skill) {

    this.skillId = skill._id!;

    this.myForm.patchValue({

      skillName: skill.skillName,

      icon: skill.icon,

    });

  }

  onSubmit() {

    if (this.skillId == '') {

      this._skillService.addSkill(this.myForm.value as Skill).subscribe(data => {

        console.log(data);

        alert("Skill Added Successfully");

        this.getSkills();

        this.myForm.reset();

      });

    }

    else {

      this._skillService.updateSkill(
        this.skillId,
        this.myForm.value as Skill
      ).subscribe(data => {

        console.log(data);

        alert("Skill Updated Successfully");

        this.getSkills();

        this.myForm.reset();

        this.skillId = '';

      });

    }

  }

  deleteSkill(id: string) {

    this._skillService.deleteSkill(id).subscribe(data => {

      console.log(data);

      alert("Skill Deleted Successfully");

      this.getSkills();

    });

  }

}