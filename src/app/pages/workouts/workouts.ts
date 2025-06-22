import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators, FormArray } from '@angular/forms';
import { Sidenav } from '../../components/sidenav/sidenav';
import { WorkoutCard } from '../../components/workout-card/workout-card';
import { ExerciseItem } from '../../components/exercise-item/exercise-item';
import { NgSelectModule } from '@ng-select/ng-select';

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
  selector: 'app-workouts',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, NgSelectModule, Sidenav, WorkoutCard, ExerciseItem],
  templateUrl: './workouts.html',
  styleUrl: './workouts.css'
})
export class Workouts implements OnInit, OnDestroy {
  showNewWorkoutForm = false;
  selectedWorkout: Workout | null = null;
  isCustomExercise: boolean = false;
  isDarkMode = false;
  private storageListener: any;

  workoutTypes = [
    'Full Body',
    'Upper Body',
    'Lower Body',
    'Push',
    'Pull',
    'Cardio',
    'Core',
    'HIIT',
    'Funcional',
    'Estiramiento',
    'Movilidad',
    'Powerlifting',
    'Calistenia',
    'CrossFit',
    'Otro'
  ];

  exerciseOptionsByType: { [key: string]: string[] } = {
    'Full Body': [
      'Sentadilla',
      'Press de Banca',
      'Peso Muerto',
      'Press Militar',
      'Remo con Barra',
      'Dominadas',
      'Plancha'
    ],
    'Upper Body': [
      'Press de Banca',
      'Press Militar',
      'Remo con Barra',
      'Dominadas',
      'Curl de Bíceps',
      'Extensiones de Tríceps',
      'Elevaciones Laterales'
    ],
    'Lower Body': [
      'Sentadilla',
      'Peso Muerto',
      'Extensiones de Cuádriceps',
      'Curl de Femoral',
      'Elevaciones de Pantorrilla',
      'Zancadas',
      'Hip Thrust'
    ],
    'Push': [
      'Press de Banca',
      'Press Militar',
      'Extensiones de Tríceps',
      'Fondos en Paralelas',
      'Press Inclinado',
      'Press Declinado'
    ],
    'Pull': [
      'Dominadas',
      'Remo con Barra',
      'Curl de Bíceps',
      'Remo en Polea',
      'Pull Down',
      'Face Pull'
    ],
    'Cardio': [
      'Correr',
      'Bicicleta',
      'Elíptica',
      'Saltar Cuerda',
      'Burpees',
      'Mountain Climbers'
    ],
    'Core': [
      'Plancha',
      'Crunches',
      'Russian Twists',
      'Elevaciones de Piernas',
      'Ab Wheel Rollout',
      'Dragon Flag'
    ],
    'HIIT': [
      'Burpees',
      'Mountain Climbers',
      'Jumping Jacks',
      'Sprint en el Sitio',
      'Escaladores',
      'Saltos con Rodillas al Pecho'
    ],
    'Funcional': [
      'Kettlebell Swing',
      'Wall Ball',
      'Box Jump',
      'Med Ball Slam',
      'Battle Ropes',
      'Farmer\'s Walk'
    ],
    'Estiramiento': [
      'Estiramiento de Isquios',
      'Estiramiento de Cuádriceps',
      'Estiramiento de Hombros',
      'Estiramiento de Pecho',
      'Estiramiento de Espalda',
      'Estiramiento de Gemelos'
    ],
    'Movilidad': [
      'Movilidad de Hombros',
      'Movilidad de Cadera',
      'Movilidad de Tobillos',
      'Movilidad de Columna',
      'Movilidad de Muñecas',
      'Movilidad de Rodillas'
    ],
    'Powerlifting': [
      'Sentadilla',
      'Press de Banca',
      'Peso Muerto',
      'Press de Hombros',
      'Remo con Barra',
      'Good Mornings'
    ],
    'Calistenia': [
      'Dominadas',
      'Fondos en Paralelas',
      'Muscle Ups',
      'Plancha',
      'Handstand Push-ups',
      'Front Lever'
    ],
    'CrossFit': [
      'Thrusters',
      'Wall Balls',
      'Box Jumps',
      'Double Unders',
      'Pull-ups',
      'Push-ups'
    ]
  };

  workouts: Workout[] = [
    {
      id: 1,
      date: '2024-03-15',
      type: 'Full Body',
      exercises: [
        { 
          name: 'Sentadilla', 
          series: [
            { reps: 5, weight: 100 },
            { reps: 5, weight: 100 },
            { reps: 5, weight: 100 }
          ]
        }
      ]
    }
  ];

  workoutForm: FormGroup;
  exerciseForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.workoutForm = this.fb.group({
      date: ['', Validators.required],
      type: ['', Validators.required]
    });

    this.exerciseForm = this.fb.group({
      name: ['', Validators.required],
      series: this.fb.array([
        this.fb.group({
          reps: ['', Validators.required],
          weight: ['', Validators.required]
        })
      ])
    });
  }

  ngOnInit() {
    this.checkTheme();
    this.storageListener = this.onStorageChange.bind(this);
    window.addEventListener('storage', this.storageListener);
    this.setupThemeWatcher();
  }

  ngOnDestroy() {
    window.removeEventListener('storage', this.storageListener);
  }

  private onStorageChange(event: StorageEvent) {
    if (event.key === 'theme') {
      this.checkTheme();
    }
  }

  private checkTheme() {
    if (typeof localStorage !== 'undefined') {
      const savedTheme = localStorage.getItem('theme');
      this.isDarkMode = savedTheme === 'dark';
    }
  }

  private setupThemeWatcher() {
    setInterval(() => {
      this.checkTheme();
    }, 100);
  }

  get seriesArray() {
    return this.exerciseForm.get('series') as FormArray;
  }

  addSeries() {
    const series = this.fb.group({
      reps: [0, [Validators.required, Validators.min(1)]],
      weight: [0, [Validators.required, Validators.min(0)]]
    });
    this.seriesArray.push(series);
  }

  removeSeries(index: number) {
    this.seriesArray.removeAt(index);
  }

  addWorkout() {
    if (this.workoutForm.valid) {
      const newWorkout: Workout = {
        id: this.workouts.length + 1,
        ...this.workoutForm.value,
        exercises: []
      };
      this.workouts.unshift(newWorkout);
      this.selectedWorkout = newWorkout;
      this.showNewWorkoutForm = false;
      this.workoutForm.reset();
      this.isCustomExercise = newWorkout.type === 'Otro';
    }
  }

  addExercise() {
    if (this.exerciseForm.valid && this.selectedWorkout) {
      const exerciseName = this.exerciseForm.get('name')?.value;
      if (exerciseName) {
        const newExercise: Exercise = {
          name: exerciseName,
          series: this.seriesArray.value
        };
        this.selectedWorkout.exercises.push(newExercise);
        this.exerciseForm.reset();
        this.seriesArray.clear();
        this.addSeries();
      }
    }
  }

  deleteWorkout(workoutId: number) {
    if (confirm('¿Estás seguro de que quieres eliminar este entrenamiento?')) {
      this.workouts = this.workouts.filter(w => w.id !== workoutId);
      if (this.selectedWorkout?.id === workoutId) {
        this.selectedWorkout = null;
      }
    }
  }

  deleteExercise(workoutId: number, exerciseIndex: number) {
    const workout = this.workouts.find(w => w.id === workoutId);
    if (workout) {
      workout.exercises.splice(exerciseIndex, 1);
    }
  }

  editWorkout(workout: Workout) {
    this.selectedWorkout = workout;
    this.isCustomExercise = workout.type === 'Otro';
  }
}
