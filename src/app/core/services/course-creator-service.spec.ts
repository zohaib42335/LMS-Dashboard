import { TestBed } from '@angular/core/testing';

import { CourseCreatorService } from './course-creator-service';

describe('CourseCreatorService', () => {
  let service: CourseCreatorService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CourseCreatorService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
