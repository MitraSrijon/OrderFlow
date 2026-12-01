import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { LucideAngularModule, Menu, Sun, Moon, Globe, LogOut } from 'lucide-angular';

import { ThemeService } from '../../core/services/theme.service';
import { PreferencesService, COUNTRY_OPTIONS } from '../../core/services/preferences.service';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [LucideAngularModule],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class HeaderComponent {
  readonly themeService = inject(ThemeService);
  readonly preferencesService = inject(PreferencesService);

  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  readonly countries = COUNTRY_OPTIONS;

  readonly icons = { Menu, Sun, Moon, Globe, LogOut };

  showProfileMenu = false;

  toggleProfileMenu(): void {
    this.showProfileMenu = !this.showProfileMenu;
  }

  onCountryChange(event: Event): void {
    const countryCode = (event.target as HTMLSelectElement).value;
    this.preferencesService.setCountry(countryCode);
  }

  logout(): void {
    this.showProfileMenu = false;
    this.authService.logout();
    this.router.navigateByUrl('/login');
  }
}
