import { Component, HostListener } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { NgxUiLoaderConfig, NgxUiLoaderModule } from 'ngx-ui-loader';
import { CustomLoader } from './shared';
import dayjs from 'dayjs/esm';
import { BnNgIdleService } from 'bn-ng-idle';
import { AuthService } from './core/services/auth.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ApiService } from './core/services/api.service';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NgxUiLoaderModule, CustomLoader],
  standalone: true,
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  title = 'bcapav-frontend';

  @HostListener('window:beforeunload')
  unloadHandler() {
    const timeNow = dayjs().format();
    localStorage.setItem('closeBrowser', timeNow);
    sessionStorage.setItem('browserReload', 'true');
  }

  constructor(
    private readonly bnIdle: BnNgIdleService,
    private readonly authService: AuthService,
    private readonly apiService: ApiService,
    private readonly router: Router,
    private readonly toastr: ToastrService,
    private readonly modal: NgbModal,
  ) {

    if (localStorage.getItem('closeBrowser')) {
      if (sessionStorage.getItem('browserReload')) {
        localStorage.removeItem('closeBrowser');
        sessionStorage.removeItem('browserReload');
      } else {
        const timeClose = localStorage.getItem('closeBrowser');
        const timeLogout = dayjs(timeClose).add(10, 'minute');
        localStorage.removeItem('closeBrowser');
      }
    }

    window.addEventListener(
      'storage',
      (event) => {
        if (event.storageArea == localStorage) {
          let token = localStorage.getItem(btoa('UserInfo'));
          if (token == undefined) {
            this.router.navigate(['/login']).then(() => {
              window.location.reload();
            });
          }
        }
      },
      false,
    );
  }
}
