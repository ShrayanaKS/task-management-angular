import { Pipe, PipeTransform } from '@angular/core';
import { Task } from '../models/task.model';

@Pipe({ name: 'filterByCategory', standalone: true })
export class FilterByCategoryPipe implements PipeTransform {
  transform(tasks: Task[], category: string): Task[] {
    if (!category || category === 'All') return tasks;
    return tasks.filter(t => t.category === category);
  }
}
