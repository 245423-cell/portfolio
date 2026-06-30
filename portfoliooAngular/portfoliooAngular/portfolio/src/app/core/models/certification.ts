export interface Certification {
  _id?: string;
  title: string;
  organization: string;
  issueDate: Date;
  certificationLink: string;
  image: string;
  isDeleted?: boolean;
}