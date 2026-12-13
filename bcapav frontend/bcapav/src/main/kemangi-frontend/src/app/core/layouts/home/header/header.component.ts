import { CommonModule, DatePipe, registerLocaleData } from '@angular/common';
import { Component, Input, OnInit, SimpleChanges } from '@angular/core';
import { MENUS_ICON } from './header';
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

  menuLogoSrc: any;

  userName: string = '';
  role: string = '';

  constructor(
    private readonly service: AuthService,
    private readonly router: Router
  ) { }
  ngOnInit(): void {
    setInterval(() => this.currentTime = new Date(), 60_000);

    let parsedUser: User | null = null;
    const encodedUser = localStorage.getItem(btoa('UserInfo'));
    if (encodedUser) {
      try {
        parsedUser = JSON.parse(atob(encodedUser));
      } catch (e) {
        parsedUser = null;
      }
    }

    if (parsedUser) {
      this.userName = parsedUser.userName;
      this.role = parsedUser.role;
    }
    else {
      this.router.navigate(['/login']);
    }
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['currentPage']) {
      const menu = MENUS_ICON.find(item => item.name === this.currentPage);

      this.menuLogoSrc = menu?.icon ?? '';
    }
  }
}
