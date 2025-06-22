import { Component, HostListener, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-sidenav',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './sidenav.html',
  styleUrl: './sidenav.css'
})
export class Sidenav implements OnInit, OnDestroy {
  isCollapsed = false;
  showUserMenu = false;
  isMobile = false;
  isOpen = false;
  isDarkMode = false;
  private resizeListener: any;
  private storageListener: any;

  ngOnInit() {
    this.checkScreenSize();
    this.checkTheme();
    this.resizeListener = this.onResize.bind(this);
    this.storageListener = this.onStorageChange.bind(this);
    window.addEventListener('resize', this.resizeListener);
    window.addEventListener('storage', this.storageListener);
    
    // Also listen for theme changes within the same tab
    this.setupThemeWatcher();
  }

  ngOnDestroy() {
    window.removeEventListener('resize', this.resizeListener);
    window.removeEventListener('storage', this.storageListener);
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent) {
    const target = event.target as Element;
    
    // Close mobile sidenav if clicking outside
    if (this.isMobile && this.isOpen) {
      const sidenav = document.querySelector('.sidenav');
      const hamburger = document.querySelector('.hamburger-btn');
      
      if (sidenav && !sidenav.contains(target) && 
          hamburger && !hamburger.contains(target)) {
        this.closeSidenav();
      }
    }
    
    // Close user menu if clicking outside
    if (this.showUserMenu) {
      const userCard = document.querySelector('.user-card');
      const userMenu = document.querySelector('.user-menu');
      
      if (userCard && !userCard.contains(target) && 
          userMenu && !userMenu.contains(target)) {
        this.showUserMenu = false;
      }
    }
  }

  private onResize() {
    this.checkScreenSize();
  }

  private onStorageChange(event: StorageEvent) {
    if (event.key === 'theme') {
      this.checkTheme();
    }
  }

  private checkScreenSize() {
    this.isMobile = window.innerWidth < 768;
    if (!this.isMobile) {
      this.isOpen = false;
    }
  }

  private checkTheme() {
    if (typeof localStorage !== 'undefined') {
      const savedTheme = localStorage.getItem('theme');
      this.isDarkMode = savedTheme === 'dark';
    }
  }

  private setupThemeWatcher() {
    // Watch for theme changes in the same tab by checking localStorage periodically
    setInterval(() => {
      this.checkTheme();
    }, 100);
  }

  toggleSidenav() {
    if (this.isMobile) {
      this.isOpen = !this.isOpen;
    } else {
      this.isCollapsed = !this.isCollapsed;
    }
    
    // Close user menu when toggling sidenav
    this.showUserMenu = false;
  }

  closeSidenav() {
    if (this.isMobile) {
      this.isOpen = false;
    }
    // Also close user menu
    this.showUserMenu = false;
  }

  toggleUserMenu() {
    this.showUserMenu = !this.showUserMenu;
    console.log('User menu toggled:', this.showUserMenu); // Debug log
  }

  logout() {
    // Close user menu first
    this.showUserMenu = false;
    
    // TODO: Implement logout logic
    console.log('Logout clicked');
    
    // For now, just show a confirmation
    if (confirm('¿Estás seguro de que quieres cerrar sesión?')) {
      // Redirect to login or clear session
      console.log('User logged out');
    }
  }
}