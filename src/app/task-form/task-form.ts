import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTabsModule } from '@angular/material/tabs';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { TaskService } from '../services/task.service';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [
    CommonModule, FormsModule, ReactiveFormsModule,
    MatCardModule, MatFormFieldModule, MatInputModule, MatSelectModule,
    MatButtonModule, MatIconModule, MatTabsModule,
    MatDatepickerModule, MatNativeDateModule
  ],
  templateUrl: './task-form.html',
  styleUrls: ['./task-form.css']
})
export class TaskFormComponent implements OnInit {
  // === REACTIVE FORM ===
  taskForm!: FormGroup;
  reactiveSuccess = '';

  // === TEMPLATE-DRIVEN FORM ===
  tdTitle = '';
  tdDescription = '';
  tdCategory: 'Work' | 'Study' | 'Personal' = 'Work';
  tdPriority: 'Low' | 'Medium' | 'High' = 'Medium';
  tdDueDate = '';
  tdSuccess = '';

  constructor(
    private fb: FormBuilder,
    private taskService: TaskService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.taskForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(50)]],
      description: ['', [Validators.maxLength(200)]],
      category: ['Work', Validators.required],
      priority: ['Medium', Validators.required],
      dueDate: ['', Validators.required]
    });
  }

  // Reactive form submit
  onReactiveSubmit(): void {
    if (this.taskForm.invalid) {
      this.taskForm.markAllAsTouched();
      return;
    }
    const val = this.taskForm.value;
    const dueStr = val.dueDate instanceof Date
      ? val.dueDate.toISOString().split('T')[0]
      : val.dueDate;
    this.taskService.addTask({
      title: val.title,
      description: val.description || 'No description.',
      completed: false,
      category: val.category,
      priority: val.priority,
      dueDate: dueStr
    });
    this.reactiveSuccess = `"${val.title}" added!`;
    this.taskForm.reset({ category: 'Work', priority: 'Medium' });
    setTimeout(() => this.router.navigate(['/tasks']), 1200);
  }

  // Template-driven form submit
  onTemplateSubmit(): void {
    if (!this.tdTitle.trim()) return;
    this.taskService.addTask({
      title: this.tdTitle,
      description: this.tdDescription || 'No description.',
      completed: false,
      category: this.tdCategory,
      priority: this.tdPriority,
      dueDate: this.tdDueDate || new Date(Date.now() + 7 * 86400000).toISOString().split('T')[0]
    });
    this.tdSuccess = `"${this.tdTitle}" added!`;
    this.tdTitle = '';
    this.tdDescription = '';
    this.tdDueDate = '';
    setTimeout(() => this.router.navigate(['/tasks']), 1200);
  }
}
