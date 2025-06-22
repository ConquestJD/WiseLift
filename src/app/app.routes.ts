import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Dashboard } from './pages/dashboard/dashboard';
import { Workouts } from './pages/workouts/workouts';
import { Progress } from './pages/progress/progress';
import { Profile } from './pages/profile/profile';
import { Login } from './pages/login/login';
import { Register } from './pages/register/register';
import { Settings } from './pages/settings/settings';

export const routes: Routes = [
    { path: 'login', component: Login },
    { path: 'register', component: Register },
    { path: '', redirectTo: 'login', pathMatch: 'full' },
    { path: 'dashboard', component: Dashboard },
    { path: 'workouts', component: Workouts },
    { path: 'progress', component: Progress },
    { path: 'profile', component: Profile },
    { path: 'settings', component: Settings },
    { path: '**', redirectTo: 'login' }
  ];
