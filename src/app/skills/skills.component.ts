import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './skills.html',
  styleUrls: ['./skills.scss']
})
export class SkillsComponent implements OnInit {
resumeFile: File | null = null;
  // 🔥 Job + Mode
  selectedJob: any;
  mode: string = 'apply'; // 'apply' or 'ats'

  // 📄 File
  selectedFile: File | null = null;

  // 🤖 ATS Result
  result: any = null;
  loading = false;

  // 📊 History
  history: any[] = [];
  showHistory = false;

  // 👤 Applicant
  applicantEmail = '';

  ngOnInit() {
    const nav = history.state;

    // ✅ Get job
    if (nav?.job) {
      this.selectedJob = nav.job;
    }

    // ✅ Get mode (apply / ats)
    if (nav?.mode) {
      this.mode = nav.mode;
    }

    // ✅ Load ATS history
    const saved = localStorage.getItem('resumeHistory');
    if (saved) {
      this.history = JSON.parse(saved);
    }
  }

  // 🔽 Toggle history
  toggleHistory() {
    this.showHistory = !this.showHistory;
  }

  // 📂 File selection
  onFileSelected(event: any) {
    const file = event.target.files[0];

    if (!file) return;

    if (file.type !== 'application/pdf') {
      alert('❌ Only PDF files allowed');
      this.selectedFile = null;
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      alert('❌ File too large (Max 2MB)');
      this.selectedFile = null;
      return;
    }

    this.selectedFile = file;
  }

  // 🤖 ATS ANALYSIS (ONLY FOR ATS MODE)
  uploadResume() {
    if (!this.selectedFile) {
      alert('⚠️ Please select a PDF file');
      return;
    }

    const formData = new FormData();
    formData.append('resume', this.selectedFile);

    if (this.selectedJob) {
      formData.append('jobSkills', JSON.stringify(this.selectedJob.skills));
    }

    this.loading = true;
    this.result = null;

    fetch('http://localhost:3000/analyze-resume', {
      method: 'POST',
      body: formData
    })
      .then(res => {
        if (!res.ok) throw new Error('Server error');
        return res.json();
      })
      .then(data => {
        this.result = data;
        this.loading = false;

        // ✅ Save history
        const newEntry = {
          score: Number(data.atsScore),
          date: new Date().toLocaleString()
        };

        this.history.unshift(newEntry);

        if (this.history.length > 3) {
          this.history = this.history.slice(0, 3);
        }

        localStorage.setItem('resumeHistory', JSON.stringify(this.history));
      })
      .catch(err => {
        console.error(err);
        this.loading = false;
        alert('❌ Failed to analyze resume');
      });
  }

  // 💼 APPLY JOB (NO ATS HERE)
  applyJob() {
  const user = localStorage.getItem('jobseeker');

  if (!user) {
    alert('Please login first');
    return;
  }

  if (!this.applicantEmail) {
    alert('Enter email');
    return;
  }

  if (!this.selectedJob) {
    alert('No job selected');
    return;
  }

  if (!this.resumeFile) {
    alert('Upload resume');
    return;
  }

  const application = {
    name: user,
    email: this.applicantEmail,
    jobTitle: this.selectedJob.title,
    company: this.selectedJob.company,
    status: 'Applied',
    date: new Date().toLocaleString(),

    // 🔥 NEW
    resumeName: this.resumeFile.name
  };

  // Save for user
  const userKey = `user_apps_${user}`;
  const userApps = JSON.parse(localStorage.getItem(userKey) || '[]');
  userApps.push(application);
  localStorage.setItem(userKey, JSON.stringify(userApps));

  // Save for recruiter
  const recruiterKey = `applications_${this.selectedJob.company}`;
  const recruiterApps = JSON.parse(localStorage.getItem(recruiterKey) || '[]');
  recruiterApps.push(application);
  localStorage.setItem(recruiterKey, JSON.stringify(recruiterApps));

  alert('✅ Applied successfully!');
}
  onResumeSelected(event: any) {
  const file = event.target.files[0];

  if (!file) return;

  if (file.type !== 'application/pdf') {
    alert('Only PDF allowed');
    return;
  }

  this.resumeFile = file;
}
}