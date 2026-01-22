import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Task } from '../models/task.model';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './task-list.html',
  styleUrls: ['./task-list.css']
})
export class TaskListComponent {


  // TASK DATA
tasks: Task[] = [
  {
    id: 1,
    title: 'Learn Angular',
    completed: false,
    category: 'Study',
    priority: 'High'
  },
  {
    id: 2,
    title: 'Do Assignment',
    completed: false,
    category: 'Study',
    priority: 'Medium'
  },
  {
    id: 3,
    title: 'Prepare Resume',
    completed: false,
    category: 'Work',
    priority: 'High'
  }
];

  // ADD TASK INPUTS
  newTaskTitle: string = '';
  newTaskCategory: 'Work' | 'Study' | 'Personal' = 'Work';

  // FILTER
  filter: 'all' | 'pending' | 'completed' = 'all';
newTaskPriority: 'Low' | 'Medium' | 'High' = 'Medium';

  // ADD TASK
addTask() {
  if (this.newTaskTitle.trim() === '') return;

  this.tasks.push({
    id: this.tasks.length + 1,
    title: this.newTaskTitle,
    completed: false,
    category: this.newTaskCategory,
    priority: this.newTaskPriority
  });

  this.newTaskTitle = '';
}

  // COMPLETED COUNT
  get completedCount(): number {
    return this.tasks.filter(task => task.completed).length;
  }

  // FILTERED TASKS
  get filteredTasks(): Task[] {
  let filtered = this.tasks;

  if (this.filter === 'pending') {
    filtered = filtered.filter(t => !t.completed);
  }

  if (this.filter === 'completed') {
    filtered = filtered.filter(t => t.completed);
  }

  if (this.selectedCategory !== 'All') {
    filtered = filtered.filter(
      t => t.category === this.selectedCategory
    );
  }

  return filtered;
}


  // PROGRESS %
  get progressPercent(): number {
    if (this.tasks.length === 0) return 0;
    return Math.round((this.completedCount / this.tasks.length) * 100);
  }
  selectedCategory: 'All' | 'Work' | 'Study' | 'Personal' = 'All';

}
