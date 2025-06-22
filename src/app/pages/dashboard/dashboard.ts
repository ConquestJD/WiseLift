import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Sidenav } from '../../components/sidenav/sidenav';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, Sidenav],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard {
  // Mock data for demonstration
  progressData = {
    currentLevel: 5,
    nextLevelProgress: 75,
    totalWorkouts: 45,
    thisWeekWorkouts: 3
  };

  recentWorkouts = [
    {
      name: 'Full Body Workout',
      date: '2024-03-15',
      duration: '45 min',
      exercises: 8
    },
    {
      name: 'Upper Body Focus',
      date: '2024-03-13',
      duration: '35 min',
      exercises: 6
    },
    {
      name: 'Leg Day',
      date: '2024-03-10',
      duration: '50 min',
      exercises: 7
    }
  ];

  achievements = [
    {
      title: 'Squat Master',
      description: 'Superaste 100 kg en sentadilla',
      date: '2024-03-14'
    },
    {
      title: 'Consistency King',
      description: '3 semanas consecutivas entrenando',
      date: '2024-03-12'
    },
    {
      title: 'Bench Press Pro',
      description: 'Nuevo PR en press de banca: 80 kg',
      date: '2024-03-08'
    }
  ];
}
