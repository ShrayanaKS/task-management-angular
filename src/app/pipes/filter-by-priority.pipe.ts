import { Pipe, PipeTransform } from '@angular/core';
import { Task } from '../models/task.model';

@Pipe({ name: 'filterByPriority', standalone: true })
export class FilterByPriorityPipe implements PipeTransform {
  transform(tasks: Task[], priority: string): Task[] {
    if (!priority || priority === 'All') return tasks;
    return tasks.filter(t => t.priority === priority);
  }
}
