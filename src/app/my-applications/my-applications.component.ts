import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-my-applications',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './my-applications.component.html',
  styleUrls: ['./my-applications.component.scss']
})
export class MyApplicationsComponent implements OnInit {

  applications: any[] = [];

  ngOnInit() {
    const user = localStorage.getItem('jobseeker');

    if (!user) return;

    const data = localStorage.getItem(`user_apps_${user}`);

    if (data) {
      this.applications = JSON.parse(data);
    }
  }
}