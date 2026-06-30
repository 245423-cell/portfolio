import { Component, OnInit } from '@angular/core';
import { SkillService } from '../../core/services/skill.service';
import { Skill } from '../../core/models/skill';

@Component({
  selector: 'app-skills',
  imports: [],
  templateUrl: './skills.html',
  styleUrl: './skills.css',
})
export class Skills implements OnInit {

  skillsData!: Skill[];

  constructor(private skillService: SkillService) {}

  ngOnInit(): void {

    console.log("Skills Component");

    this.skillService.getSkills().subscribe((data: any) => {

      console.log(data);

      this.skillsData = data;

    });

  }

}