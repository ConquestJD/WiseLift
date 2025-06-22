import { Component } from '@angular/core';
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
export class Settings {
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

  toggleTheme() {
    this.settings.theme = this.settings.theme === 'light' ? 'dark' : 'light';
    // TODO: Implement theme switching logic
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