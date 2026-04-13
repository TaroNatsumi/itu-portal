export type UserRole = 
  | 'Applicant' 
  | 'Student' 
  | 'Teacher' 
  | 'AcademicDept' 
  | 'AQAD' 
  | 'ResourceDept' 
  | 'Accountant' 
  | 'DeputyDirector' 
  | 'Admin' 
  | 'ITOps';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

export interface NavItem {
  label: string;
  icon: string;
  path: string;
  roles: UserRole[];
}
