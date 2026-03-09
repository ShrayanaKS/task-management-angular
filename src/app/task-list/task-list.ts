import { Component, OnInit } from '@angular/core';
import { CommonModule, AsyncPipe, DatePipe, SlicePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatChipsModule } from '@angular/material/chips';
import { MatTableModule } from '@angular/material/table';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatDialog/*, MatDialogModule*/ } from '@angular/material/dialog';
import { Task } from '../models/task.model';
import { TaskService } from '../services/task.service';
import { HighlightPriorityDirective } from '../directives/highlight-priority.directive';
import { HighlightOverdueDirective } from '../directives/highlight-overdue.directive';
import { ConfirmDialogComponent } from '../shared/confirm-dialog';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [
    CommonModule, FormsModule, RouterModule, DatePipe, SlicePipe,
    MatCardModule, MatButtonModule, MatIconModule, MatProgressBarModule,
    MatChipsModule, MatTableModule, MatFormFieldModule, MatInputModule,
    MatSelectModule, MatTooltipModule,
    HighlightPriorityDirective, HighlightOverdueDirective
  ],
  templateUrl: './task-list.html',
  styleUrls: ['./task-list.css']
})
export class TaskListComponent implements OnInit {
  tasks$!: Observable<Task[]>;
  allTasks: Task[] = [];
  filter = 'all';
  selectedCategory = 'All';
  selectedPriority = 'All';

  newTaskTitle = '';
  newTaskDescription = '';
  newTaskCategory: 'Work' | 'Study' | 'Personal' = 'Work';
  newTaskPriority: 'Low' | 'Medium' | 'High' = 'Medium';
  newTaskDueDate = '';

  displayedColumns = ['status', 'title', 'category', 'priority', 'dueDate', 'actions'];

  constructor(
    private taskService: TaskService,
    private dialog: MatDialog,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.tasks$ = this.taskService.getTasks$();
    this.tasks$.subscribe(tasks => this.allTasks = tasks);
    this.route.queryParams.subscribe(params => {
      this.selectedCategory = params['category'] || 'All';
    });
  }

  get filteredTasks(): Task[] {
    let filtered = this.allTasks;
    if (this.filter === 'pending') filtered = filtered.filter(t => !t.completed);
    if (this.filter === 'completed') filtered = filtered.filter(t => t.completed);
    if (this.selectedCategory !== 'All') filtered = filtered.filter(t => t.category === this.selectedCategory);
    if (this.selectedPriority !== 'All') filtered = filtered.filter(t => t.priority === this.selectedPriority);
    return filtered;
  }

  get completedCount(): number {
    return this.allTasks.filter(t => t.completed).length;
  }

  get progressPercent(): number {
    if (this.allTasks.length === 0) return 0;
    return Math.round((this.completedCount / this.allTasks.length) * 100);
  }

  addTask(): void {
    if (!this.newTaskTitle.trim()) return;
    this.taskService.addTask({
      title: this.newTaskTitle,
      description: this.newTaskDescription || 'No description provided.',
      completed: false,
      category: this.newTaskCategory,
      priority: this.newTaskPriority,
      dueDate: this.newTaskDueDate || new Date(Date.now() + 7 * 86400000).toISOString().split('T')[0]
    });
    this.newTaskTitle = '';
    this.newTaskDescription = '';
    this.newTaskDueDate = '';
  }

  toggleComplete(task: Task): void {
    this.taskService.toggleComplete(task.id);
  }

  deleteTask(id: number, event: Event): void {
    event.stopPropagation();
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      width: '380px',
      data: { title: 'Delete Task', message: 'Are you sure you want to delete this task?', confirmText: 'Delete' }
    });
    dialogRef.afterClosed().subscribe(result => {
      if (result) this.taskService.deleteTask(id);
    });
  }
}
