import { Component, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { CourseService, Course } from '../../services/course.service';

@Component({
  selector: 'app-course-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './course-list.component.html',
  styleUrl: './course-list.component.css'
})
export class CourseListComponent implements OnInit {
  courses: Course[] = [];
  loading = false;
  error = '';

  constructor(private courseService: CourseService, private router: Router) {}

  ngOnInit(): void {
    this.fetchCourses();
  }

  fetchCourses(): void {
    this.loading = true;
    this.error = '';
    this.courseService.getCourses().subscribe({
      next: (data) => {
        this.courses = data || [];
        this.loading = false;
      },
      error: (err) => {
        this.error = err.error?.message || 'Failed to load courses. Please check if the backend server is running.';
        console.error('Error loading courses:', err);
        this.loading = false;
      }
    });
  }

  onEdit(course: Course): void {
    if (!course._id) return;
    this.router.navigate(['/courses/edit', course._id]);
  }

  onDelete(course: Course): void {
    if (!course._id) return;
    const confirmDelete = confirm(`Are you sure you want to delete "${course.title}"?`);
    if (!confirmDelete) return;

    this.error = '';
    this.courseService.deleteCourse(course._id).subscribe({
      next: () => {
        this.fetchCourses();
      },
      error: (err) => {
        this.error = err.error?.message || 'Failed to delete course. Please try again.';
        console.error('Error deleting course:', err);
      }
    });
  }
}
