import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CustomerHeader } from '../customer-header/customer-header';

@Component({
  selector: 'app-customer-layout',
  standalone: true,
  imports: [RouterOutlet, CustomerHeader],
  templateUrl: './customer-layout.html',
  styleUrl: './customer-layout.scss',
})
export class CustomerLayoutComponent {}
