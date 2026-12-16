import { Component, OnInit } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { User } from '../../core/models/user';
import { NgxUiLoaderService } from 'ngx-ui-loader';

@Component({
  selector: "app-admin-home",
  templateUrl: "./admin-home.component.html",
  styleUrls: ["./admin-home.component.scss"],
  standalone: true,
  imports: [CommonModule, FormsModule],
  providers: [DatePipe]
})
export class AdminHomeComponent implements OnInit {

  constructor(private ngxLoader: NgxUiLoaderService) {}

  ngOnInit(): void {
    
  }
}