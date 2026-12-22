import { CanActivate, ForbiddenException, Injectable } from '@nestjs/common';
import { AuthService } from '../auth.service';

@Injectable()
export class RegistrationOpenGuard implements CanActivate {
  constructor(private authService: AuthService) {}

  canActivate(): boolean {
    if (!this.authService.isRegistrationOpen()) {
      throw new ForbiddenException('Registration is closed');
    }
    return true;
  }
}
