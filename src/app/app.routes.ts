import { Routes } from '@angular/router';
import { RoleSelectionComponent } from './role-selection/role-selection.component';
import { HomeComponent } from './home/home.component';
import { JobsComponent } from './jobs/jobs.component';
import { SkillsComponent } from './skills/skills.component';
import { RecruiterLoginComponent } from './recruiter-login/recruiter-login.component';
import { RecruiterDashboardComponent } from './recruiter-dashboard/recruiter-dashboard.component';
import { JobseekerLoginComponent } from './jobseeker-login/jobseeker-login.component';
import { MyApplicationsComponent } from './my-applications/my-applications.component';

export const routes: Routes = [
  { path: '', component: RoleSelectionComponent },
  { path: 'home', component: HomeComponent },
  { path: 'jobs', component: JobsComponent },
  { path: 'skills', component: SkillsComponent },

  // ✅ Recruiter flow
  { path: 'recruiter', component: RecruiterLoginComponent },
  { path: 'recruiter-dashboard', component: RecruiterDashboardComponent },
  { path: 'jobseeker-login', component: JobseekerLoginComponent },
{ path: 'my-applications', component: MyApplicationsComponent },
];