import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

interface Job {
  title: string;
  description: string;
  skills: string[];
  company: string;
  isOpen?: boolean;
}

@Component({
  selector: 'app-jobs',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './jobs.html',
  styleUrls: ['./jobs.scss']
})
export class JobsComponent implements OnInit {

  constructor(private router: Router) {}

  jobs: Job[] = [];
  filteredJobs: Job[] = [];
  searchText = '';

  ngOnInit() {
    const storedJobs = localStorage.getItem('allJobs');

    if (storedJobs) {
      this.jobs = JSON.parse(storedJobs);

      // ✅ IMPORTANT: avoid reference issue
      this.filteredJobs = [...this.jobs];
    }
  }

  // 🔍 FILTER FUNCTION (IMPROVED)
  filterJobs() {
    const text = this.searchText.trim().toLowerCase();

    if (!text) {
      this.filteredJobs = [...this.jobs];
      return;
    }

    this.filteredJobs = this.jobs.filter(job =>
      job.title.toLowerCase().includes(text) ||
      job.skills.some(skill => skill.toLowerCase().includes(text))
    );
  }

  // 🔽 Toggle dropdown
  toggleJob(job: Job) {
    job.isOpen = !job.isOpen;
  }

  // 🎯 Apply
  applyJob(job: Job) {
    this.router.navigate(['/skills'], {
      state: { job, mode: 'apply' }
    });
  }

  // 🤖 ATS
  checkATS(job: Job) {
    this.router.navigate(['/skills'], {
      state: { job, mode: 'ats' }
    });
  }
}