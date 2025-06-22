import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddWorkoutForm } from './add-workout-form';

describe('AddWorkoutForm', () => {
  let component: AddWorkoutForm;
  let fixture: ComponentFixture<AddWorkoutForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddWorkoutForm]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddWorkoutForm);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
