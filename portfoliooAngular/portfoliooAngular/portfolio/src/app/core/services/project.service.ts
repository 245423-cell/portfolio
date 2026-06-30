import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Project } from '../models/project';

@Injectable({
  providedIn: 'root'
})
export class ProjectService {

  constructor(private http: HttpClient) {}

  getProjects() {
    return this.http.get<Project[]>('http://localhost:3000/project');
  }

  addProject(data: Project) {
    return this.http.post('http://localhost:3000/project', data);
  }

  updateProject(id: string, data: Project) {
    return this.http.put(`http://localhost:3000/project/${id}`, data);
  }

  deleteProject(id: string) {
    return this.http.delete(`http://localhost:3000/project/${id}`);
  }

}