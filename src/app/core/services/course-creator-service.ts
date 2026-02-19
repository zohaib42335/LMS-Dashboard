import { Injectable, signal } from '@angular/core';

export interface CourseDraft {
  title: string;
  category: string;
  instructor: string;
  lessons: { title: string; duration: string }[];
}

@Injectable({
  providedIn: 'root',
})
export class CourseCreatorService {
  isSaving = signal(false);

  saveCourse(data: CourseDraft) {
    this.isSaving.set(true);
    console.log('Pushing to API...', data);
    
    // Simulate API delay
    return new Promise(resolve => {
      setTimeout(() => {
        this.isSaving.set(false);
        resolve(true);
      }, 1500);
    });
  }
  
}
