import { Component } from '@angular/core';
import { CommonModule, AsyncPipe, DatePipe } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Observable } from 'rxjs';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { MatDialog } from '@angular/material/dialog';
import { Task } from '../models/task.model';
import { TaskService } from '../services/task.service';
import { ConfirmDialogComponent } from '../shared/confirm-dialog';

@Component({
  selector: 'app-completed-tasks',
  standalone: true,
  imports: [
    CommonModule, RouterModule, AsyncPipe, DatePipe,
    MatCardModule, MatButtonModule, MatIconModule, MatTableModule
  ],
  templateUrl: './completed-tasks.html',
  styleUrls: ['./completed-tasks.css']
})
export class CompletedTasksComponent {
  completedTasks$: Observable<Task[]>;
  displayedColumns = ['title', 'category', 'priority', 'dueDate', 'actions'];

  constructor(
    private taskService: TaskService,
    private dialog: MatDialog
  ) {
    this.completedTasks$ = this.taskService.getCompletedTasks$();
  }

  undoComplete(task: Task): void {
    this.taskService.toggleComplete(task.id);
  }

  deleteTask(id: number): void {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      width: '380px',
      data: { title: 'Delete Task', message: 'Remove this completed task permanently?', confirmText: 'Delete' }
    });
    dialogRef.afterClosed().subscribe(result => {
      if (result) this.taskService.deleteTask(id);
    });
  }
}
