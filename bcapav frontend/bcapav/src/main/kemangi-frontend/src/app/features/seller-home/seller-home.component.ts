import { Component, OnInit } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { User } from '../../core/models/user';
import { NgxUiLoaderService } from 'ngx-ui-loader';
import { TableComponent } from '../../shared';
@Component({
  selector: "app-seller-home",
  templateUrl: "./seller-home.component.html",
  styleUrls: ["./seller-home.component.scss"],
  standalone: true,
  imports: [CommonModule, FormsModule, TableComponent],
  providers: [DatePipe] // <-- Provide DatePipe here
})
export class SellerHomeComponent implements OnInit {
  clickedNewOrder: boolean = false;

  newOrderDetailColumn = [
    {
      key: 'no',
      label: 'No',
      width: '50px',
    },
    {
      key: 'item',
      label: 'Item',
      width: '100px'
    },
    {
      key: 'qty',
      label: 'Qty',
      width: '50px',
    },
    {
      key: 'price',
      label: '',
      width: '100px',
    },
    {
      key: 'total',
      label: 'Total',
      width: '100px',
    },
    {
      key: 'action',
      label: 'Action',
      width: '100px',
    },
  ];

  ngOnInit(): void {

  }

  newOrder() {
    this.clickedNewOrder = true;
  }

  cancelOrder() {
    this.clickedNewOrder = false;
  }
}