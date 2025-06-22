import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Series {
  reps: number;
  weight: number;
}

interface Exercise {
  name: string;
  series: Series[];
}

interface Workout {
  id: number;
  date: string;
  type: string;
  exercises: Exercise[];
}

@Component({
  selector: 'app-workout-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './workout-card.html',
  styleUrl: './workout-card.css'
})
export class WorkoutCard {
  @Input() workout!: Workout;
  @Input() isSelected = false;
  @Output() select = new EventEmitter<Workout>();
  @Output() delete = new EventEmitter<number>();
  showDetails = false;

  onSelect() {
    this.select.emit(this.workout);
  }

  onDelete(event: Event) {
    event.stopPropagation();
    this.delete.emit(this.workout.id);
  }

  getTotalSets(): number {
    return this.workout.exercises.reduce((total, exercise) => total + exercise.series.length, 0);
  }
}
