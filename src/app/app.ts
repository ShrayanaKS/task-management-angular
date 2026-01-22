import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TaskListComponent } from './task-list/task-list';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    TaskListComponent   // ✅ valid standalone import
  ],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {
  currentView: 'dashboard' | 'tasks' = 'dashboard';
}
