import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
// import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  // templateUrl: './app.component.html',
  template: `
  
  <div class="card form-card p-4">
  <h4 class="text-center mb-4 fw-bold">Dynamic Skills Form</h4>
  <form [formGroup]="usrform" (ngSubmit)="onSubmit()">
  <!-- Name -->
  <div class="mb-3">
    <label class="form-label fw-semibold">Name</label>
    <input type="text" class="form-control" formControlName="name" placeholder="Enter name">
    <div class="text-danger" *ngIf="f?.touched">
      <small *ngIf="f?.errors?.['required']">Field is required</small>
      <small *ngIf="f?.errors?.['minlength']">minimum 3 characters are required</small>
    </div>
  </div>

  <!-- Skills -->
  <div class="mb-2">
    <label class="form-label fw-semibold">Skills</label>

    <div class="d-flex gap-2 mb-3 pill-group custom" *ngFor="let s of skill.controls;let i=index" formArrayName="skills">
  <div class="grp">
    <input  type="text" class="form-control" placeholder="Enter skill" formControlName={{i}}>
    
    <button type="button" *ngIf="skill.length > 1" (click)="remove(i)"  class="btn btn-danger remove-btn">✕</button>
      <div class="text-danger" *ngIf="skill.at(i).touched">
      <small *ngIf="skill.at(i).errors?.['required']">Field is required</small>
      <small *ngIf="skill.at(i).errors?.['minlength']">minimum 2 characters are required</small>
    </div>
  </div>
    
    </div>
  </div>

  <!-- Add Skill -->
  <button type="button" class="btn btn-primary w-100 mb-3" (click)="add()">
    + Add Skill
  </button>

  <!-- Submit -->
  <button type="submit" [disabled]="usrform.invalid" class="btn btn-success w-100">
    Submit
  </button>
</form>
</div>

  `,
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'formArray';

  private fb = inject(FormBuilder);

  usrform : FormGroup = this.fb.group({
    name : ['',[Validators.required,Validators.minLength(3)]],
    skills : this.fb.array([
      this.fieldCreator()
    ])

  })


  fieldCreator(){
    return this.fb.control('',[Validators.required,Validators.minLength(2)]);
  }

  get f(){
    return this.usrform.get('name');
  }

  get skill() : FormArray{
    return this.usrform.get('skills') as FormArray;
  }

  add(){
    this.skill.push(this.fieldCreator());
  }
  remove(idx : number){
    this.skill.removeAt(idx)
  }


  onSubmit(){
    alert("Submitted");
    console.log(this.usrform.value);
    this.usrform.reset();
  }
}


