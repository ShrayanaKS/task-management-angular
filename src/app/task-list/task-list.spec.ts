import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Task } from '../../models/task.model';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './task-list.html',
  styleUrls: ['./task-list.css']
})
export class TaskListComponent {
  tasks: Task[] = [
    { id: 1, title: 'Learn Angular', description: 'Basics', completed: false },
    { id: 2, title: 'Do Assignment', description: 'College work', completed: true }
  ];
}
