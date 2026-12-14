import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Router } from '@angular/router';
import { User } from '../../core/models/user';
import { AuthService } from '../../core/services/auth.service';
import { HttpClientModule } from '@angular/common/http';
import { NgxUiLoaderService } from 'ngx-ui-loader';
import { ToastrService } from 'ngx-toastr';
import { ApiService } from '../../core/services/api.service';
import { LoginService } from './loginService';
@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, HttpClientModule],
})
export class LoginComponent implements OnInit {
  loginForm: FormGroup;
  isSubmitted = false;
  error = '';

  defaultErrorMessage = 'Username/Password Salah!';

  constructor(
    private readonly formBuilder: FormBuilder,
    private readonly router: Router,
    private readonly service: LoginService,
    private readonly ngxLoader: NgxUiLoaderService,
    private readonly toastr: ToastrService,
    private readonly apiService: ApiService
  ) {
    this.loginForm = this.formBuilder.group({
      userId: ['', Validators.required],
      password: ['', Validators.required],
    });
  }
  ngOnInit(): void {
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
      this.router.navigate(['/home']);
    }
  }

  get formControls() {
    return this.loginForm.controls;
  }

  navigateToHome() {

    // this.router.navigate(['/home/seller/dashboard']);
    // // this.router.navigate(['/home/admin/dashboard']);
    // return;

    this.error = '';

    this.ngxLoader.start();
    if (this.loginForm.invalid) {
      this.error = 'Username/Password Kosong!';
      this.ngxLoader.stop();
      return;
    }

    const data = this.loginForm.value;
    if (data.userId && data.password) {
      this.ngxLoader.start();
      this.service
        .obtainAccessToken(data)
        .pipe()
        .subscribe(
          (response: any) => {
            this.ngxLoader.stop();

            if (response.accessToken) {
              localStorage.setItem(
                btoa('UserInfo'),
                btoa(JSON.stringify(response))
              );

              const role = response.role;

              if (role === 'SELLER')
                this.router.navigate(['/home/seller/dashboard']);
              if (role === 'ADMIN')
                this.router.navigate(['/home/admin/dashboard']);
            }
          },
          (error) => {
            this.ngxLoader.stop();
            if (error.status === 401) {
              this.error = this.defaultErrorMessage;
              setTimeout(() => { }, 500);
            } else {

            }
          }
        );
    }
    return;
  }
}
