import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { SigninComponent } from './components/auth/signin/signin.component';
import { LoginComponent } from './components/auth/login/login.component';
import { TasklistComponent } from './components/task/tasklist/tasklist.component';
import { TaskformComponent } from './components/task/taskform/taskform.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';

export const routes: Routes = [
    { path: "", component: HomeComponent },
    { path: "home", component: HomeComponent },
    { path: "signin", component: SigninComponent },
    { path: "login", component: LoginComponent },
    { path: "task-list", component: TasklistComponent },
    { path: "task-form", component: TaskformComponent },
    { path: "dashboard", component: DashboardComponent }
];
