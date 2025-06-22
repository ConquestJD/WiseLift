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
  private resizeListener: any;

  ngOnInit() {
    this.checkScreenSize();
    this.resizeListener = this.onResize.bind(this);
    window.addEventListener('resize', this.resizeListener);
  }

  ngOnDestroy() {
    window.removeEventListener('resize', this.resizeListener);
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent) {
    if (this.isMobile && this.isOpen) {
      const sidenav = document.querySelector('.sidenav');
      const hamburger = document.querySelector('.hamburger-btn');
      
      if (sidenav && !sidenav.contains(event.target as Node) && 
          hamburger && !hamburger.contains(event.target as Node)) {
        this.closeSidenav();
      }
    }
  }

  private onResize() {
    this.checkScreenSize();
  }

  private checkScreenSize() {
    this.isMobile = window.innerWidth < 768;
    if (!this.isMobile) {
      this.isOpen = false;
    }
  }

  toggleSidenav() {
    if (this.isMobile) {
      this.isOpen = !this.isOpen;
    } else {
      this.isCollapsed = !this.isCollapsed;
    }
  }

  closeSidenav() {
    if (this.isMobile) {
      this.isOpen = false;
    }
  }

  toggleUserMenu() {
    this.showUserMenu = !this.showUserMenu;
  }

  logout() {
    // TODO: Implement logout logic
    console.log('Logout clicked');
  }
}