import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class LoginComponent {

  nome = '';
  senha = '';
  mensagem = '';

  constructor(
  private authService: AuthService,
  private router: Router
) {}

  login() {

    this.authService
      .login(this.nome, this.senha)
      .subscribe({

        next: (usuario: any) => {

          localStorage.setItem(
            'usuario',
            JSON.stringify(usuario)
          );

          this.router.navigate(['/home']);
        },

        error: (erro) => {

          this.mensagem =
            erro.error.message;
        }
      });
  }
}