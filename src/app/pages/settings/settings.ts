import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Sidenav } from '../../components/sidenav/sidenav';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule, FormsModule, Sidenav],
  templateUrl: './settings.html',
  styleUrl: './settings.css'
})
export class Settings implements OnInit, OnDestroy {
  settings = {
    units: 'kg',
    language: 'es',
    theme: 'light',
    notifications: {
      email: true,
      app: true,
      inactivityAlert: true
    },
    externalConnections: {
      googleFit: false,
      appleHealth: false,
      strava: false
    }
  };

  isDarkMode = false;

  ngOnInit() {
    // Load theme from localStorage if available
    if (typeof localStorage !== 'undefined') {
      const savedTheme = localStorage.getItem('theme');
      if (savedTheme) {
        this.settings.theme = savedTheme;
        this.isDarkMode = savedTheme === 'dark';
        this.applyBodyTheme();
      }
    }
  }

  ngOnDestroy() {
    // Clean up body theme class when component is destroyed
    if (typeof document !== 'undefined') {
      document.body.classList.remove('dark-mode');
    }
  }

  toggleTheme() {
    this.settings.theme = this.settings.theme === 'light' ? 'dark' : 'light';
    this.isDarkMode = this.settings.theme === 'dark';
    
    // Save theme preference to localStorage
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem('theme', this.settings.theme);
    }
    
    // Apply theme to body
    this.applyBodyTheme();
  }

  private applyBodyTheme() {
    if (typeof document === 'undefined') return;

    if (this.isDarkMode) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }

  toggleNotification(type: 'email' | 'app' | 'inactivityAlert') {
    this.settings.notifications[type] = !this.settings.notifications[type];
  }

  toggleExternalConnection(service: 'googleFit' | 'appleHealth' | 'strava') {
    this.settings.externalConnections[service] = !this.settings.externalConnections[service];
  }

  deleteAccount() {
    if (confirm('¿Estás seguro de que quieres eliminar tu cuenta? Esta acción no se puede deshacer.')) {
      // TODO: Implement account deletion logic
      console.log('Account deletion requested');
    }
  }
} 