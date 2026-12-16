import { Component, OnInit } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { User } from '../../core/models/user';
import { NgxUiLoaderService } from 'ngx-ui-loader';
import { AppMenuItem } from '../../shared/components/menu-item/menu-item';

@Component({
  selector: 'app-admin-menu',
  templateUrl: './admin-menu.component.html',
  styleUrls: ['./admin-menu.component.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, AppMenuItem],
  providers: [DatePipe],
})
export class AdminMenuComponent implements OnInit {
  constructor(private ngxLoader: NgxUiLoaderService) {}

  ngOnInit(): void {}
}