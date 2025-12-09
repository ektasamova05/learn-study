import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { CourseService, Course } from '../../services/course.service';

@Component({
  selector: 'app-course-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './course-form.component.html',
  styleUrl: './course-form.component.css'
})
export class CourseFormComponent implements OnInit {
  courseForm!: FormGroup;
  isEditMode = false;
  courseId: string | null = null;
  titleText = 'Add New Course';
  error = '';
  loading = false;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private courseService: CourseService
  ) {}

  ngOnInit(): void {
    this.courseForm = this.fb.group({
      title: ['', [Validators.required, Validators.maxLength(100)]],
      description: ['', [Validators.required, Validators.maxLength(500)]],
      instructor: ['', [Validators.required, Validators.maxLength(100)]],
      category: ['', [Validators.required, Validators.maxLength(50)]],
      level: ['Beginner', Validators.required],
      duration: [1, [Validators.required, Validators.min(1)]]
    });

    this.courseId = this.route.snapshot.paramMap.get('id');
    if (this.courseId) {
      this.isEditMode = true;
      this.titleText = 'Edit Course';
      this.loadCourse(this.courseId);
    }
  }

  loadCourse(id: string): void {
    this.loading = true;
    this.error = '';
    this.courseService.getCourse(id).subscribe({
      next: (course) => {
        if (course) {
          this.courseForm.patchValue(course);
        }
        this.loading = false;
      },
      error: (err) => {
        this.error = err.error?.message || 'Failed to load course. Please check if the backend server is running.';
        console.error('Error loading course:', err);
        this.loading = false;
      }
    });
  }

  onSubmit(): void {
    if (this.courseForm.invalid) return;

    const course: Course = this.courseForm.value;
    this.loading = true;
    this.error = '';

    if (this.isEditMode && this.courseId) {
      this.courseService.updateCourse(this.courseId, course).subscribe({
        next: () => {
          this.loading = false;
          this.router.navigate(['/courses']);
        },
        error: (err) => {
          this.error = err.error?.message || 'Failed to update course. Please try again.';
          console.error('Error updating course:', err);
          this.loading = false;
        }
      });
    } else {
      this.courseService.createCourse(course).subscribe({
        next: () => {
          this.loading = false;
          this.router.navigate(['/courses']);
        },
        error: (err) => {
          this.error = err.error?.message || 'Failed to create course. Please check if the backend server is running.';
          console.error('Error creating course:', err);
          this.loading = false;
        }
      });
    }
  }

  get f() {
    return this.courseForm.controls;
  }
}
