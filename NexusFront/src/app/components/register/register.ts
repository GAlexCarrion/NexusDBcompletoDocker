import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth-service';
import { Usuario } from '../../../models/usuario.model';
import { Navbar } from "../navbar/navbar";

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink, Navbar],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  registerForm: FormGroup;
  mensaje = signal('');
  cargando = signal(false);

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
  ) {
    this.registerForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      nombreCompleto: ['', [Validators.required]],
      intereses: [''],
      edad: [20, [Validators.required, Validators.min(0)]], // Valor inicial más cercano al perfil universitario
      ocupacion: [''],
      rol: ['LECTOR'],
    });
  }

  onSubmit() {
    if (this.registerForm.valid) {
      this.cargando.set(true);
      this.mensaje.set('Iniciando transferencia de datos...');
      
      const { password, ...datosUsuario } = this.registerForm.value;

      this.authService.registrar(datosUsuario as Usuario, password).subscribe({
        next: () => {
          this.mensaje.set('¡Registro exitoso! Identidad confirmada en el clúster.');
          setTimeout(() => this.router.navigate(['/login']), 2000);
        },
        error: (err) => {
          this.cargando.set(false);
          this.mensaje.set('Error de Inserción: ' + (err.message || 'Fallo en la base de datos'));
          console.error('[DATABASE_ERROR]:', err);
        },
      });
    }
  }
}