import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Job {
  title: string;
  description: string;
  skills: string[];
  company: string;
}

@Component({
  selector: 'app-recruiter-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './recruiter-dashboard.component.html',
  styleUrls: ['./recruiter-dashboard.component.scss']
})
export class RecruiterDashboardComponent implements OnInit {

  currentRecruiter: string = '';

  title = '';
  description = '';
  skillInput = '';
  skills: string[] = [];

  jobs: Job[] = [];
  applicants: any[] = [];

  currentView = 'dashboard';

  ngOnInit() {
    this.currentRecruiter = localStorage.getItem('recruiter') || '';

    if (!this.currentRecruiter) {
      alert('Please login first');
      return;
    }

    // 🔥 Load recruiter jobs
    const savedJobs = localStorage.getItem(this.currentRecruiter);
    if (savedJobs) {
      this.jobs = JSON.parse(savedJobs);
    }

    // 🔥 Load applicants
    this.loadApplicants();
  }

  changeView(view: string) {
    this.currentView = view;
  }

  addSkill() {
    if (this.skillInput.trim()) {
      this.skills.push(this.skillInput.trim());
      this.skillInput = '';
    }
  }

  removeSkill(index: number) {
    this.skills.splice(index, 1);
  }

  postJob() {
    if (!this.title || !this.description || this.skills.length === 0) {
      alert('Fill all fields');
      return;
    }

    const newJob: Job = {
      title: this.title,
      description: this.description,
      skills: [...this.skills],
      company: this.currentRecruiter
    };

    this.jobs.push(newJob);

    // Save recruiter jobs
    localStorage.setItem(this.currentRecruiter, JSON.stringify(this.jobs));

    // Save global jobs
    const allJobs = JSON.parse(localStorage.getItem('allJobs') || '[]');
    allJobs.push(newJob);
    localStorage.setItem('allJobs', JSON.stringify(allJobs));

    this.title = '';
    this.description = '';
    this.skills = [];

    alert('✅ Job posted!');
  }

  // 🔥 LOAD APPLICANTS
  loadApplicants() {
    const key = `applications_${this.currentRecruiter}`;
    const data = localStorage.getItem(key);

    this.applicants = data ? JSON.parse(data) : [];
  }

  // 🔥 UPDATE STATUS
  updateStatus(index: number, status: string) {
    this.applicants[index].status = status;

    // Save back to recruiter
    localStorage.setItem(
      `applications_${this.currentRecruiter}`,
      JSON.stringify(this.applicants)
    );

    // 🔥 ALSO UPDATE USER SIDE
    const user = this.applicants[index].name;
    const userKey = `user_apps_${user}`;
    const userApps = JSON.parse(localStorage.getItem(userKey) || '[]');

    userApps.forEach((app: any) => {
      if (
        app.jobTitle === this.applicants[index].jobTitle &&
        app.company === this.currentRecruiter
      ) {
        app.status = status;
      }
    });

    localStorage.setItem(userKey, JSON.stringify(userApps));
  }
  sortApplicants(type: string) {

  if (type === 'date') {
    this.applicants.sort((a, b) =>
      new Date(b.date).getTime() - new Date(a.date).getTime()
    );
  }

  if (type === 'name') {
    this.applicants.sort((a, b) =>
      a.name.localeCompare(b.name)
    );
  }

  if (type === 'status') {
    const order: any = {
      'Shortlisted': 1,
      'Applied': 2,
      'Rejected': 3
    };

    this.applicants.sort((a, b) =>
      order[a.status] - order[b.status]
    );
  }
}
}