import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { trigger, state, style, transition, animate } from '@angular/animations';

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
  styleUrl: './exercise-item.css',
  animations: [
    trigger('slideDown', [
      transition(':enter', [
        style({ height: '0', opacity: '0', overflow: 'hidden' }),
        animate('300ms ease-out', style({ height: '*', opacity: '1' }))
      ]),
      transition(':leave', [
        style({ height: '*', opacity: '1', overflow: 'hidden' }),
        animate('300ms ease-in', style({ height: '0', opacity: '0' }))
      ])
    ])
  ]
})
export class ExerciseItem {
  @Input() exercise!: Exercise;
  @Input() onDelete!: () => void;
  showDetails = false;

  // Calculate 1RM using Epley formula
  calculateRM(reps: number, weight: number): number {
    if (reps === 1) return weight;
    return weight * (1 + reps / 30);
  }
}
