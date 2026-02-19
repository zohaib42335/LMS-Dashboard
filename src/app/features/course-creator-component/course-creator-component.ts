import { Component, inject } from '@angular/core';
import { FormBuilder, Validators, FormArray, ReactiveFormsModule } from '@angular/forms';
import { CourseCreatorService } from '../../core/services/course-creator-service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-course-creator-component',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './course-creator-component.html',
  styleUrl: './course-creator-component.css',
})
export class CourseCreatorComponent {
  private fb = inject(FormBuilder);
  private creatorService = inject(CourseCreatorService);
  
  isSaving = this.creatorService.isSaving;

  // Define the form structure
  courseForm = this.fb.group({
    title: ['', [Validators.required, Validators.minLength(5)]],
    category: ['Development', Validators.required],
    description: ['', Validators.required],
    lessons: this.fb.array([]) // Dynamic array
  });

  get lessons() {
    return this.courseForm.get('lessons') as FormArray;
  }

  addLesson() {
    const lessonForm = this.fb.group({
      title: ['', Validators.required],
      duration: ['10:00', Validators.required]
    });
    this.lessons.push(lessonForm);
  }

  removeLesson(index: number) {
    this.lessons.removeAt(index);
  }

  async onSubmit() {
    if (this.courseForm.valid) {
      await this.creatorService.saveCourse(this.courseForm.value as any);
      alert('Course published successfully!');
      this.courseForm.reset();
      this.lessons.clear();
    }
  }

}
