import { Component, OnInit } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatChipsModule } from '@angular/material/chips';
import { MatDialog } from '@angular/material/dialog';
import { Task } from '../models/task.model';
import { TaskService } from '../services/task.service';
import { AuthService } from '../services/auth.service';
import { ConfirmDialogComponent } from '../shared/confirm-dialog';

@Component({
  selector: 'app-task-detail',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule, RouterModule, DatePipe,
    MatCardModule, MatButtonModule, MatIconModule,
    MatFormFieldModule, MatInputModule, MatSelectModule, MatChipsModule
  ],
  templateUrl: './task-detail.html',
  styleUrls: ['./task-detail.css']
})
export class TaskDetailComponent implements OnInit {
  task: Task | undefined;
  isEditing = false;
  editForm!: FormGroup;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private fb: FormBuilder,
    private taskService: TaskService,
    public authService: AuthService,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.task = this.taskService.getTaskById(id);

    this.editForm = this.fb.group({
      title: [this.task?.title || '', [Validators.required, Validators.minLength(3), Validators.maxLength(50)]],
      description: [this.task?.description || '', [Validators.maxLength(200)]],
      category: [this.task?.category || 'Work', Validators.required],
      priority: [this.task?.priority || 'Medium', Validators.required],
      dueDate: [this.task?.dueDate || '', Validators.required]
    });
  }

  toggleEdit(): void {
    this.isEditing = !this.isEditing;
  }

  saveChanges(): void {
    if (this.editForm.invalid || !this.task) {
      this.editForm.markAllAsTouched();
      return;
    }
    const val = this.editForm.value;
    this.task.title = val.title;
    this.task.description = val.description;
    this.task.category = val.category;
    this.task.priority = val.priority;
    this.task.dueDate = val.dueDate;
    this.taskService.updateTask(this.task);
    this.isEditing = false;
  }

  toggleComplete(): void {
    if (this.task) {
      this.taskService.toggleComplete(this.task.id);
      this.task = this.taskService.getTaskById(this.task.id);
    }
  }

  deleteTask(): void {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      width: '380px',
      data: { title: 'Delete Task', message: 'This task will be permanently deleted.', confirmText: 'Delete' }
    });
    dialogRef.afterClosed().subscribe(result => {
      if (result && this.task) {
        this.taskService.deleteTask(this.task.id);
        this.router.navigate(['/tasks']);
      }
    });
  }

  goBack(): void {
    this.router.navigate(['/tasks']);
  }
}
