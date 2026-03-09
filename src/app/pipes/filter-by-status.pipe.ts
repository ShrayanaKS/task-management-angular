import { Pipe, PipeTransform } from '@angular/core';
import { Task } from '../models/task.model';

@Pipe({ name: 'filterByStatus', standalone: true })
export class FilterByStatusPipe implements PipeTransform {
  transform(tasks: Task[], status: string): Task[] {
    if (!status || status === 'all') return tasks;
    if (status === 'completed') return tasks.filter(t => t.completed);
    if (status === 'pending') return tasks.filter(t => !t.completed);
    return tasks;
  }
}
