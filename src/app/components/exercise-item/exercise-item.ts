import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Series {
  reps: number;
  weight: number;
}

interface Exercise {
  name: string;
  series: Series[];
}

@Component({
  selector: 'app-exercise-item',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './exercise-item.html',
  styleUrl: './exercise-item.css'
})
export class ExerciseItem {
  @Input() exercise!: Exercise;
  @Input() onDelete!: () => void;
  showDetails = false;
}
