import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-customer-home',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './customer-home.html',
  styleUrl: './customer-home.scss',
})
export class CustomerHome {}
