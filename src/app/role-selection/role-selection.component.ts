import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-role-selection',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './role-selection.html',
  styleUrls: ['./role-selection.scss']
})
export class RoleSelectionComponent {

  constructor(private router: Router) {}

  goToJobSeeker() {
    this.router.navigate(['/home']);
  }

  goToRecruiter() {
  this.router.navigate(['/recruiter']);
}
}