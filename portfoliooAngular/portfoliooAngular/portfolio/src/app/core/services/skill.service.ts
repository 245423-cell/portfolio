import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Skill } from '../models/skill';

@Injectable({
  providedIn: 'root'
})
export class SkillService {

  constructor(private http: HttpClient) {}

  getSkills() {
    return this.http.get<Skill[]>('http://localhost:3000/skills');
  }

  addSkill(data: Skill) {
    return this.http.post('http://localhost:3000/skills', data);
  }

  updateSkill(id: string, data: Skill) {
    return this.http.put(`http://localhost:3000/skills/${id}`, data);
  }

  deleteSkill(id: string) {
    return this.http.delete(`http://localhost:3000/skills/${id}`);
  }

}