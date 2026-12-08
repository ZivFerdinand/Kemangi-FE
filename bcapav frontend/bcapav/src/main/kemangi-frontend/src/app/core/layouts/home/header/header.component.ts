import { CommonModule, DatePipe, registerLocaleData } from '@angular/common';
import { Component, Input, OnInit, SimpleChanges } from '@angular/core';

import { Router } from '@angular/router';
import { AuthService } from '../../../../core/services/auth.service';
import { User } from '../../../models/user';
import localeId from '@angular/common/locales/id';
registerLocaleData(localeId);

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
  imports: [CommonModule, DatePipe],
  standalone: true,
})
export class HeaderComponent implements OnInit {
  @Input() currentPage = 'Dashboard';
  currentTime = new Date();

  isDropdownOpen = false;
  fullName: string | undefined = '';
  roleName: string | undefined = '';
  @Input() isSidebarCollapsed = true;
  constructor(
    private readonly service: AuthService,
    private readonly router: Router
  ) { }
  ngOnInit(): void {
    if (localStorage.getItem(btoa('profileUser'))) {
      const encodedUser = localStorage.getItem(btoa('profileUser'));
      let parsedUser: User | null = null;
      if (encodedUser) {
        try {
          parsedUser = JSON.parse(atob(encodedUser));
        } catch (e) {
          parsedUser = null;
        }
      }

      this.fullName = parsedUser?.fullName;
      this.roleName = parsedUser?.roleName;
    }
    setInterval(() => this.currentTime = new Date(), 60_000);

  }

  // ngOnChanges(changes: SimpleChanges): void {
  //   if (changes['currentPage']) {
  //     console.log('currentPage changed:', changes['currentPage'].currentValue);
  //   }
  // }


  toggleDropdown() {
    this.isDropdownOpen = !this.isDropdownOpen;
  }
  closeDropdown() {
    this.isDropdownOpen = false;
  }
  async logout() {
    await this.service.logout();


    this.router.navigate(['/login'])
  }
}
