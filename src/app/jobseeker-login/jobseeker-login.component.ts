import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-jobseeker-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './jobseeker-login.component.html',
  styleUrls: ['./jobseeker-login.component.scss']
})
export class JobseekerLoginComponent {

  username = '';

  constructor(private router: Router) {}

  login() {
    if (!this.username.trim()) {
      alert('Enter username');
      return;
    }

    localStorage.setItem('jobseeker', this.username);

    this.router.navigate(['/my-applications']);
  }
}