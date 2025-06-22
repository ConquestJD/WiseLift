import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Sidenav } from '../../components/sidenav/sidenav';

@Component({
  selector: 'app-progress',
  standalone: true,
  imports: [CommonModule, FormsModule, Sidenav],
  templateUrl: './progress.html',
  styleUrl: './progress.css'
})
export class Progress {
  selectedExercise = 'squat';
  selectedTimeRange = '3m';
  exercises = [
    { id: 'squat', name: 'Sentadilla' },
    { id: 'bench', name: 'Press de Banca' },
    { id: 'deadlift', name: 'Peso Muerto' },
    { id: 'ohp', name: 'Press Militar' }
  ];

  timeRanges = [
    { id: '1m', name: '1 Mes' },
    { id: '3m', name: '3 Meses' },
    { id: '6m', name: '6 Meses' },
    { id: '1y', name: '1 Año' }
  ];

  // Mock data for demonstration
  exerciseData = {
    squat: {
      current1RM: 120,
      history: [
        { date: '2024-03-15', weight: 115, reps: 3 },
        { date: '2024-03-08', weight: 110, reps: 3 },
        { date: '2024-03-01', weight: 105, reps: 3 }
      ]
    },
    bench: {
      current1RM: 85,
      history: [
        { date: '2024-03-14', weight: 80, reps: 3 },
        { date: '2024-03-07', weight: 75, reps: 3 },
        { date: '2024-02-29', weight: 70, reps: 3 }
      ]
    }
  };

  calculate1RM(weight: number, reps: number): number {
    // Brzycki Formula
    return weight * (36 / (37 - reps));
  }

  getExerciseData() {
    return this.exerciseData[this.selectedExercise as keyof typeof this.exerciseData] || {
      current1RM: 0,
      history: []
    };
  }

  getProgressPercentage(): number {
    const data = this.getExerciseData();
    if (!data.history.length) return 0;
    const firstRM = this.calculate1RM(data.history[0].weight, data.history[0].reps);
    const currentRM = data.current1RM;
    return ((currentRM - firstRM) / firstRM) * 100;
  }

  getComparisonWidth(exerciseId: string): number {
    const data = this.exerciseData[exerciseId as keyof typeof this.exerciseData];
    return ((data?.current1RM || 0) / 150) * 100;
  }

  getExercise1RM(exerciseId: string): number {
    const data = this.exerciseData[exerciseId as keyof typeof this.exerciseData];
    return data?.current1RM || 0;
  }
}
