import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink, ActivatedRoute } from '@angular/router';
import { ThemeService } from '../../../core/services/theme.service';

import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class LoginComponent {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  email = '';
  password = '';

  loading = false;
  errorMessage = '';
  showPassword = false;
  successMessage = '';

  readonly themeService = inject(ThemeService);

  toggleTheme(): void {
    this.themeService.toggleTheme();
  }

  constructor() {
    this.route.queryParams.subscribe((params) => {
      if (params['registered'] === 'true') {
        this.successMessage = 'Account created successfully! Please sign in.';
      }
    });
  }

  onSubmit(): void {
    if (!this.email.trim() || !this.password) {
      this.errorMessage = 'Please enter your email and password.';
      return;
    }

    this.loading = true;
    this.errorMessage = '';

    this.authService
      .login({
        email: this.email.trim(),
        password: this.password,
      })
      .subscribe({
        next: (response) => {
          this.loading = false;

          if (response.role === 'ADMIN') {
            this.router.navigateByUrl('/');
          } else if (response.role === 'CUSTOMER') {
            this.router.navigateByUrl('/shop');
          }
        },
        error: (error) => {
          this.loading = false;

          this.errorMessage =
            error.status === 401
              ? 'Invalid email or password.'
              : 'Unable to login. Please try again.';
        },
      });
  }
}
