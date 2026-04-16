import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RecruiterLoginComponent } from './recruiter-login.component';

describe('RecruiterLogin', () => {
  let component: RecruiterLoginComponent;
  let fixture: ComponentFixture<RecruiterLoginComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RecruiterLoginComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(RecruiterLoginComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
