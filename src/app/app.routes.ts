import { Routes } from '@angular/router';
import { TaskListComponent } from './task-list/task-list';
import { TaskFormComponent } from './task-form/task-form';
import { TaskDetailComponent } from './task-detail/task-detail';
import { CompletedTasksComponent } from './completed-tasks/completed-tasks';
import { LoginComponent } from './login/login';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [

  { path: '', redirectTo: 'tasks', pathMatch: 'full' },
  { path: 'tasks', component: TaskListComponent },
  { path: 'add-task', component: TaskFormComponent, canActivate: [authGuard] },
  { path: 'completed', component: CompletedTasksComponent },
  { path: 'task/:id', component: TaskDetailComponent },
  { path: 'login', component: LoginComponent },
  { path: '**', redirectTo: 'tasks' }
];
