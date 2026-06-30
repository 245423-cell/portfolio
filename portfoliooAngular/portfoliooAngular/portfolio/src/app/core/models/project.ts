export interface Project {
  _id?: string;
  projectName: string;
  description: string;
  image: string;
  github: string;
  liveDemo: string;
  technologies: string[];
  isDeleted?: boolean;
}