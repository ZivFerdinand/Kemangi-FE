import { Component, EventEmitter, HostListener, Input, OnInit, Output } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { ApiService } from '../../../services/api.service';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../services/auth.service';
import { SharedDataService } from '../../../services/shared-data.service';
import { NgxUiLoaderService } from 'ngx-ui-loader';
import { User } from '../../../models/user';

declare var $: any;

@Component({
  selector: 'app-bottom-bar',
  templateUrl: './bottom-bar.component.html',
  styleUrls: ['./bottom-bar.component.scss'],
  imports: [CommonModule, RouterModule],
})
export class BottomBarComponent implements OnInit {
  activeRoute: any;
  str: any;

  role: string = '';
  activePage: string = 'Dashboard';
  @Output() currentPageChange = new EventEmitter<string>();


  iconClick(menuName: string) {
    this.activePage = menuName
    this.currentPageChange.emit(menuName);

    if (this.role === 'ADMIN') {
      if (menuName === 'Dashboard') {
        this.router.navigate(['home/admin/dashboard'])
      }
      if (menuName === 'Menu') {
        this.router.navigate(['home/admin/menu']);
      }
    }

    if (this.role === 'SELLER') {
      if (menuName === 'Dashboard') {
        this.router.navigate(['home/seller/dashboard']);
      }
    }
  }

  constructor(
    private readonly router: Router,
    private readonly ngxLoader: NgxUiLoaderService
  ) { }

  ngOnInit() {
    setTimeout(() => {
      $('#metismenu').metisMenu();
    }, 10);

    setTimeout(() => {
      let str = window.location.href;
      this.str = str.slice(str.lastIndexOf('#') + 1);

      let questionMarkIndex = this.str.indexOf('?');
      if (questionMarkIndex !== -1)
        this.str = this.str.substring(0, questionMarkIndex);

      console.log('Current Path', str)
    }, 5);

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
      this.role = parsedUser.role;
    }
  }

  async logout() {
    this.ngxLoader.start()
    // await this.authService.logout();

    localStorage.removeItem(btoa("UserInfo"));
    this.router.navigate(['/login']).then(() => {
      window.location.reload();
    });
  }
}
