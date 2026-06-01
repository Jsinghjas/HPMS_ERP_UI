import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService  } from '../../../core/services/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './login.html',
  styleUrl: './login.css'
})

export class Login {

  username = '';
  password = '';
  loading = false;
  errorMessage = '';

  constructor(private router: Router,
    private Auth: AuthService
  ) {}

  login() {

  if (!this.username || !this.password)
  {
    this.errorMessage = 'Please enter user name and password';
    return;
  }


  this.loading = true;
  this.errorMessage = '';

  const payload = {
    username: this.username,
    password: this.password

  };
  console.log('PAYLOAD', payload);

  this.Auth.login(payload).subscribe({

    next: (response) => {
      console.log('API SUCCESS', response);
      this.loading = false;

      // SAVE TOKEN
      localStorage.setItem('token', response.token);

      // SAVE USERNAME
      localStorage.setItem('username', response.username);

      // REDIRECT
      this.router.navigateByUrl('/dashboard');
    },
    error: (error) => {
      console.log('API ERROR', error);
      this.loading = false;
      this.errorMessage = 'Invalid Username or Password';
    }
  });
}
}