import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { Sidenav } from '../../components/sidenav/sidenav';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    Sidenav
  ],
  templateUrl: './profile.html',
  styleUrl: './profile.css'
})
export class Profile implements OnInit, OnDestroy {
  isEditMode = false;
  isDarkMode = false;
  private storageListener: any;
  
  user = {
    name: 'John Doe',
    age: 28,
    weight: 75,
    height: 175,
    email: 'john.doe@ejemplo.com',
    level: 5,
    memberSince: 'Enero 2024',
    goal: 'Ganar músculo',
    avatar: 'assets/images/default-avatar.png',
    stats: {
      totalWorkouts: 156,
      totalExercises: 1240,
      totalWeight: 12500,
      totalReps: 8750,
      streak: 15,
      totalTime: 78
    }
  };

  recentAchievements = [
    {
      title: 'Primera Semana',
      description: 'Completaste tu primera semana de entrenamientos',
      date: '15 Dic 2024'
    },
    {
      title: 'Peso Personal',
      description: 'Nuevo récord personal en press de banca',
      date: '12 Dic 2024'
    },
    {
      title: 'Constancia',
      description: '10 días consecutivos entrenando',
      date: '10 Dic 2024'
    }
  ];

  constructor() {}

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

  toggleEditMode() {
    if (this.isEditMode) {
      // Save changes logic here
      this.saveProfile();
    }
    this.isEditMode = !this.isEditMode;
  }

  saveProfile() {
    // Here you would typically save user data to a service
    console.log('Saving profile:', this.user);
  }

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.user.avatar = e.target.result;
      };
      reader.readAsDataURL(file);
    }
  }

  triggerFileInput() {
    const fileInput = document.getElementById('avatarInput') as HTMLInputElement;
    fileInput?.click();
  }

  exportData() {
    // Export user data logic
    const dataStr = JSON.stringify(this.user, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = 'wiselift-profile-data.json';
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  }
}
