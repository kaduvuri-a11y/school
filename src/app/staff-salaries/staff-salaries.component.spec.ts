import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StaffSalariesComponent } from './staff-salaries.component';

describe('StaffSalariesComponent', () => {
  let component: StaffSalariesComponent;
  let fixture: ComponentFixture<StaffSalariesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ StaffSalariesComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StaffSalariesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
