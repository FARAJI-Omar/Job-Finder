import { inject, Injectable } from "@angular/core";
import { AuthService } from "../services/auth.service";
import { CanActivate, Router } from "@angular/router";

@Injectable({ providedIn: 'root' })

export class GuestGuard implements CanActivate {
    private authService = inject(AuthService);
    private router = inject(Router);

    canActivate(): boolean {
        if (this.authService.currentUser) {
            this.router.navigate(['/jobs']);
            return false;
        }
        return true;
    }
}