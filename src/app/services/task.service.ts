import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of, throwError } from 'rxjs';
import { map, delay } from 'rxjs/operators';
import { Task } from '../models/task.model';

@Injectable({ providedIn: 'root' })
export class TaskService {
  private readonly STORAGE_KEY = 'taskify_tasks';
  private tasksSubject = new BehaviorSubject<Task[]>(this.loadFromStorage());
  tasks$ = this.tasksSubject.asObservable();

  private defaultTasks: Task[] = [
    {
      id: 1, title: 'Learn Angular',
      description: 'Study Angular components, services, routing, and dependency injection.',
      completed: false, category: 'Study', priority: 'High',
      dueDate: '2026-03-15', createdAt: new Date('2026-03-01').toISOString()
    },
    {
      id: 2, title: 'Do Assignment',
      description: 'Complete the Angular Task Management assignment with all required features.',
      completed: false, category: 'Study', priority: 'Medium',
      dueDate: '2026-03-20', createdAt: new Date('2026-03-02').toISOString()
    },
    {
      id: 3, title: 'Prepare Resume',
      description: 'Update resume with latest project experience and skills.',
      completed: false, category: 'Work', priority: 'High',
      dueDate: '2026-03-08', createdAt: new Date('2026-03-03').toISOString()
    },
    {
      id: 4, title: 'Grocery Shopping',
      description: 'Buy vegetables, fruits, milk, and bread from the store.',
      completed: true, category: 'Personal', priority: 'Low',
      dueDate: '2026-03-10', createdAt: new Date('2026-03-04').toISOString()
    },
    {
      id: 5, title: 'Team Meeting Notes',
      description: 'Summarize action items from the weekly team sync meeting.',
      completed: true, category: 'Work', priority: 'Medium',
      dueDate: '2026-03-12', createdAt: new Date('2026-03-05').toISOString()
    }
  ];

  constructor() {
    if (!localStorage.getItem(this.STORAGE_KEY)) {
      this.saveToStorage(this.defaultTasks);
      this.tasksSubject.next(this.defaultTasks);
    }
  }

  private loadFromStorage(): Task[] {
    const data = localStorage.getItem(this.STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  }

  private saveToStorage(tasks: Task[]): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(tasks));
  }

  private refreshTasks(): void {
    const tasks = this.loadFromStorage();
    this.tasksSubject.next(tasks);
  }

  getTasks(): Task[] {
    return this.loadFromStorage();
  }

  getTasks$(): Observable<Task[]> {
    return this.tasks$;
  }

  getTaskById(id: number): Task | undefined {
    return this.loadFromStorage().find(t => t.id === id);
  }

  getTaskById$(id: number): Observable<Task | undefined> {
    return this.tasks$.pipe(map(tasks => tasks.find(t => t.id === id)));
  }

  getCompletedTasks$(): Observable<Task[]> {
    return this.tasks$.pipe(map(tasks => tasks.filter(t => t.completed)));
  }

  getPendingTasks$(): Observable<Task[]> {
    return this.tasks$.pipe(map(tasks => tasks.filter(t => !t.completed)));
  }

  addTask(task: Omit<Task, 'id' | 'createdAt'>): Task {
    const tasks = this.loadFromStorage();
    const newTask: Task = {
      ...task,
      id: tasks.length > 0 ? Math.max(...tasks.map(t => t.id)) + 1 : 1,
      createdAt: new Date().toISOString()
    };
    tasks.push(newTask);
    this.saveToStorage(tasks);
    this.refreshTasks();
    return newTask;
  }

  updateTask(updated: Task): void {
    const tasks = this.loadFromStorage().map(t => t.id === updated.id ? updated : t);
    this.saveToStorage(tasks);
    this.refreshTasks();
  }

  deleteTask(id: number): void {
    const tasks = this.loadFromStorage().filter(t => t.id !== id);
    this.saveToStorage(tasks);
    this.refreshTasks();
  }

  toggleComplete(id: number): void {
    const tasks = this.loadFromStorage();
    const task = tasks.find(t => t.id === id);
    if (task) {
      task.completed = !task.completed;
      this.saveToStorage(tasks);
      this.refreshTasks();
    }
  }

  getCompletedTasks(): Task[] {
    return this.loadFromStorage().filter(t => t.completed);
  }
}
