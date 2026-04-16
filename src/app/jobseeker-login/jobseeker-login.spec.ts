import { ComponentFixture, TestBed } from '@angular/core/testing';

import { JobseekerLoginComponent } from './jobseeker-login.component';

describe('JobseekerLogin', () => {
  let component: JobseekerLoginComponent;
  let fixture: ComponentFixture<JobseekerLoginComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [JobseekerLoginComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(JobseekerLoginComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
