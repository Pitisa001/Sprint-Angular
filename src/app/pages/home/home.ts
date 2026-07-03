import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class HomeComponent {

  constructor(
    private router: Router
  ) {}

  logout() {

    localStorage.removeItem('usuario');

    this.router.navigate(['/']);
  }



   menuAberto = false;
  
  toggleMenu() {
    this.menuAberto = !this.menuAberto;
  }

  
  fecharMenu() {
    this.menuAberto = false;
  }
}