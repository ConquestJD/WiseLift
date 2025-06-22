import { Component, OnInit, ViewChild, ElementRef, AfterViewInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { trigger, state, style, transition, animate, query, stagger } from '@angular/animations';
import { Sidenav } from '../../components/sidenav/sidenav';

@Component({
  selector: 'app-progress',
  standalone: true,
  imports: [CommonModule, FormsModule, Sidenav],
  templateUrl: './progress.html',
  styleUrl: './progress.css',
  animations: [
    trigger('slideInUp', [
      transition(':enter', [
        style({ transform: 'translateY(50px)', opacity: 0 }),
        animate('0.5s ease-out', style({ transform: 'translateY(0)', opacity: 1 }))
      ])
    ]),
    trigger('slideInLeft', [
      transition(':enter', [
        style({ transform: 'translateX(-50px)', opacity: 0 }),
        animate('0.3s ease-out', style({ transform: 'translateX(0)', opacity: 1 }))
      ])
    ]),
    trigger('slideInRight', [
      transition(':enter', [
        style({ transform: 'translateX(50px)', opacity: 0 }),
        animate('0.3s ease-out', style({ transform: 'translateX(0)', opacity: 1 }))
      ])
    ]),
    trigger('fadeIn', [
      transition(':enter', [
        style({ opacity: 0 }),
        animate('0.3s ease-in', style({ opacity: 1 }))
      ]),
      transition(':leave', [
        animate('0.3s ease-out', style({ opacity: 0 }))
      ])
    ])
  ]
})
export class Progress implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('chartCanvas', { static: false }) chartCanvas!: ElementRef<HTMLCanvasElement>;
  @ViewChild('chartContainer', { static: false }) chartContainer!: ElementRef<HTMLDivElement>;
  
  isDarkMode = false;
  private storageListener: any;
  
  selectedExercise = 'squat';
  selectedTimeRange = '3m';
  chartType: 'line' | 'bar' = 'line';
  showAllHistory = false;
  showAddRecordForm = false;
  showGoalForm = false;
  
  chart: any = null;
  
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

  goals = [
    { exercise: 'Sentadilla', target: 150, current: 120 },
    { exercise: 'Press de Banca', target: 100, current: 85 },
    { exercise: 'Peso Muerto', target: 180, current: 140 }
  ];

  personalRecords = [
    { exercise: 'Sentadilla', weight: 120, date: '15 Mar 2024' },
    { exercise: 'Press de Banca', weight: 85, date: '12 Mar 2024' },
    { exercise: 'Peso Muerto', weight: 140, date: '10 Mar 2024' }
  ];

  newRecord = {
    date: new Date().toISOString().split('T')[0],
    weight: 0,
    reps: 1
  };

  // Mock data for demonstration
  exerciseData = {
    squat: {
      current1RM: 120,
      history: [
        { date: '2024-03-15', weight: 115, reps: 3 },
        { date: '2024-03-08', weight: 110, reps: 3 },
        { date: '2024-03-01', weight: 105, reps: 3 },
        { date: '2024-02-22', weight: 100, reps: 3 },
        { date: '2024-02-15', weight: 95, reps: 3 },
        { date: '2024-02-08', weight: 90, reps: 3 }
      ]
    },
    bench: {
      current1RM: 85,
      history: [
        { date: '2024-03-14', weight: 80, reps: 3 },
        { date: '2024-03-07', weight: 75, reps: 3 },
        { date: '2024-02-29', weight: 70, reps: 3 },
        { date: '2024-02-22', weight: 65, reps: 3 },
        { date: '2024-02-15', weight: 60, reps: 3 }
      ]
    },
    deadlift: {
      current1RM: 140,
      history: [
        { date: '2024-03-13', weight: 135, reps: 2 },
        { date: '2024-03-06', weight: 130, reps: 2 },
        { date: '2024-02-28', weight: 125, reps: 2 }
      ]
    },
    ohp: {
      current1RM: 60,
      history: [
        { date: '2024-03-12', weight: 55, reps: 3 },
        { date: '2024-03-05', weight: 52.5, reps: 3 },
        { date: '2024-02-27', weight: 50, reps: 3 }
      ]
    }
  };

  ngOnInit() {
    this.checkTheme();
    this.storageListener = this.onStorageChange.bind(this);
    window.addEventListener('storage', this.storageListener);
    this.setupThemeWatcher();
  }

  ngOnDestroy() {
    window.removeEventListener('storage', this.storageListener);
  }

  ngAfterViewInit() {
    setTimeout(() => {
      this.initChart();
    }, 100);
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

  onExerciseChange() {
    this.updateChart();
  }

  onTimeRangeChange(rangeId: string) {
    this.selectedTimeRange = rangeId;
    this.updateChart();
  }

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
    const firstRM = this.calculate1RM(data.history[data.history.length - 1].weight, data.history[data.history.length - 1].reps);
    const currentRM = data.current1RM;
    return ((currentRM - firstRM) / firstRM) * 100;
  }

  getComparisonWidth(exerciseId: string): number {
    const data = this.exerciseData[exerciseId as keyof typeof this.exerciseData];
    const maxRM = Math.max(...Object.values(this.exerciseData).map(d => d.current1RM));
    return ((data?.current1RM || 0) / maxRM) * 100;
  }

  getExercise1RM(exerciseId: string): number {
    const data = this.exerciseData[exerciseId as keyof typeof this.exerciseData];
    return data?.current1RM || 0;
  }

  getStreak(): number {
    // Mock implementation - in real app, calculate from workout data
    return 12;
  }

  getFilteredHistory() {
    const data = this.getExerciseData();
    return this.showAllHistory ? data.history : data.history.slice(0, 3);
  }

  formatDate(dateStr: string): string {
    const date = new Date(dateStr);
    return date.toLocaleDateString('es-ES', { 
      day: 'numeric', 
      month: 'short' 
    });
  }

  getGoalProgress(goal: any): number {
    return (goal.current / goal.target) * 100;
  }

  editRecord(record: any) {
    // Implementation for editing record
    console.log('Edit record:', record);
  }

  deleteRecord(record: any) {
    // Implementation for deleting record
    console.log('Delete record:', record);
  }

  addRecord() {
    if (this.newRecord.weight && this.newRecord.reps) {
      const data = this.getExerciseData();
      data.history.unshift({
        date: this.newRecord.date,
        weight: this.newRecord.weight,
        reps: this.newRecord.reps
      });
      
      // Update current 1RM if this is a new record
      const new1RM = this.calculate1RM(this.newRecord.weight, this.newRecord.reps);
      if (new1RM > data.current1RM) {
        data.current1RM = new1RM;
      }
      
      this.updateChart();
      this.showAddRecordForm = false;
      this.resetNewRecord();
    }
  }

  resetNewRecord() {
    this.newRecord = {
      date: new Date().toISOString().split('T')[0],
      weight: 0,
      reps: 1
    };
  }

  initChart() {
    if (!this.chartCanvas) return;
    
    const canvas = this.chartCanvas.nativeElement;
    const ctx = canvas.getContext('2d');
    
    if (!ctx) return;
    
    // Simple canvas-based chart implementation
    this.drawChart(ctx, canvas);
  }

  updateChart() {
    if (!this.chartCanvas) return;
    
    const canvas = this.chartCanvas.nativeElement;
    const ctx = canvas.getContext('2d');
    
    if (!ctx) return;
    
    // Clear and redraw
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    this.drawChart(ctx, canvas);
  }

  drawChart(ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement) {
    const data = this.getExerciseData();
    if (!data.history.length) return;
    
    // Set canvas size
    const container = this.chartContainer.nativeElement;
    canvas.width = container.clientWidth;
    canvas.height = 300;
    
    const padding = 40;
    const chartWidth = canvas.width - (padding * 2);
    const chartHeight = canvas.height - (padding * 2);
    
    // Get data points
    const points = data.history.map(record => ({
      x: new Date(record.date).getTime(),
      y: this.calculate1RM(record.weight, record.reps),
      weight: record.weight,
      reps: record.reps
    })).reverse(); // Reverse to show chronological order
    
    if (points.length === 0) return;
    
    // Calculate scales
    const minX = Math.min(...points.map(p => p.x));
    const maxX = Math.max(...points.map(p => p.x));
    const minY = Math.min(...points.map(p => p.y)) * 0.9;
    const maxY = Math.max(...points.map(p => p.y)) * 1.1;
    
    // Draw grid
    ctx.strokeStyle = '#e5e7eb';
    ctx.lineWidth = 1;
    
    // Vertical grid lines
    for (let i = 0; i <= 5; i++) {
      const x = padding + (chartWidth * i / 5);
      ctx.beginPath();
      ctx.moveTo(x, padding);
      ctx.lineTo(x, padding + chartHeight);
      ctx.stroke();
    }
    
    // Horizontal grid lines
    for (let i = 0; i <= 5; i++) {
      const y = padding + (chartHeight * i / 5);
      ctx.beginPath();
      ctx.moveTo(padding, y);
      ctx.lineTo(padding + chartWidth, y);
      ctx.stroke();
    }
    
    // Draw data
    if (this.chartType === 'line') {
      this.drawLineChart(ctx, points, minX, maxX, minY, maxY, padding, chartWidth, chartHeight);
    } else {
      this.drawBarChart(ctx, points, minX, maxX, minY, maxY, padding, chartWidth, chartHeight);
    }
    
    // Draw axes labels
    ctx.fillStyle = '#6b7280';
    ctx.font = '12px Arial';
    ctx.textAlign = 'center';
    
    // Y-axis labels
    for (let i = 0; i <= 5; i++) {
      const value = minY + ((maxY - minY) * (5 - i) / 5);
      const y = padding + (chartHeight * i / 5);
      ctx.fillText(value.toFixed(0) + ' kg', 20, y + 4);
    }
  }

  drawLineChart(ctx: CanvasRenderingContext2D, points: any[], minX: number, maxX: number, minY: number, maxY: number, padding: number, chartWidth: number, chartHeight: number) {
    // Draw line
    ctx.strokeStyle = '#667eea';
    ctx.lineWidth = 3;
    ctx.beginPath();
    
    points.forEach((point, index) => {
      const x = padding + ((point.x - minX) / (maxX - minX)) * chartWidth;
      const y = padding + chartHeight - ((point.y - minY) / (maxY - minY)) * chartHeight;
      
      if (index === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
    });
    
    ctx.stroke();
    
    // Draw points
    ctx.fillStyle = '#667eea';
    points.forEach(point => {
      const x = padding + ((point.x - minX) / (maxX - minX)) * chartWidth;
      const y = padding + chartHeight - ((point.y - minY) / (maxY - minY)) * chartHeight;
      
      ctx.beginPath();
      ctx.arc(x, y, 4, 0, 2 * Math.PI);
      ctx.fill();
    });
  }

  drawBarChart(ctx: CanvasRenderingContext2D, points: any[], minX: number, maxX: number, minY: number, maxY: number, padding: number, chartWidth: number, chartHeight: number) {
    const barWidth = chartWidth / points.length * 0.8;
    
    ctx.fillStyle = '#667eea';
    
    points.forEach((point, index) => {
      const x = padding + (chartWidth * index / points.length) + (chartWidth / points.length - barWidth) / 2;
      const barHeight = ((point.y - minY) / (maxY - minY)) * chartHeight;
      const y = padding + chartHeight - barHeight;
      
      ctx.fillRect(x, y, barWidth, barHeight);
    });
  }


}
