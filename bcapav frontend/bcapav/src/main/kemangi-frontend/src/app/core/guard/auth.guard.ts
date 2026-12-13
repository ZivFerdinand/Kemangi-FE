import { Injectable } from '@angular/core';
import {
  CanActivate,
  ActivatedRouteSnapshot,
  RouterStateSnapshot,
  Router,
} from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { User } from '../models/user';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { FailedModal } from '../../shared';

@Injectable({
  providedIn: 'root',
})
export class AuthGuard implements CanActivate {
  constructor(
    private readonly router: Router,
    private readonly authService: AuthService,
    private readonly modalService: NgbModal,
  ) { }

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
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
      if (route.data['menuCode'] != parsedUser.role) {
        this.router.navigate(['home/dashboard']);
        const modalRef = this.modalService.open(FailedModal, {
          scrollable: true,
          windowClass: 'modal-holder',
          centered: true,
        });
        modalRef.componentInstance.errorCode = 403;
        modalRef.componentInstance.title = 'Sorry';
        modalRef.componentInstance.message = 'Access is denied';
        return false;
      }
      return true;
    }

    this.router.navigate(['/login']).then(() => {
      window.location.reload();
    });

    return false;
  }
}
