import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-recruiter-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './recruiter-login.html',
  styleUrls: ['./recruiter-login.scss']
})
export class RecruiterLoginComponent {

  username = '';
  errorMessage = '';

  validUsers = ['wipro', 'infosys', 'tcs'];

  constructor(private router: Router) {}

  login() {
    const user = this.username.trim().toLowerCase();

    if (!user) {
      this.errorMessage = '⚠ Please enter username';
      return;
    }

    if (this.validUsers.includes(user)) {
      localStorage.setItem('recruiter', user);

      this.errorMessage = '';
      this.router.navigate(['/recruiter-dashboard']);
    } else {
      this.errorMessage = '❌ Invalid username (wipro / infosys / tcs)';
    }
  }
}