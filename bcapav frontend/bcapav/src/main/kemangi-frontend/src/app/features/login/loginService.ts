import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { BehaviorSubject, map, Observable } from 'rxjs';
import { Router } from '@angular/router';
// import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { ToastrService } from 'ngx-toastr';
import { NgxUiLoaderService } from 'ngx-ui-loader';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';

import { HttpClient, HttpHeaders, HttpContext } from '@angular/common/http';
import { User } from '../../core/models/user';

@Injectable({
  providedIn: 'root',
})
export class LoginService {
  base_URL = `${environment.API_KEY}`;

  constructor(
    private readonly httpClient: HttpClient
  ) {
  }
  obtainAccessToken(loginData: User) {
    const payload = {
      userId: loginData.userId,
      password: loginData.password,
    };

    return this.httpClient
      .post<{
        accessToken: string;
        tokenType: string;
      }>(`${this.base_URL}/api/auth/login`, payload)
    //   .pipe(
    //     map((res) => {
    //       localStorage.setItem('currentUser', JSON.stringify(res));
    //       return res;
    //     }),
    //   );
  }
}
