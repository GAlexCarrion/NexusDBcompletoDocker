import { CommonModule } from '@angular/common';
import { Component, effect, inject, ChangeDetectorRef, signal, computed } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth-service';
import { UsuarioService } from '../../services/usuario-service';
import { Usuario } from '../../../models/usuario.model';
import { Navbar } from "../../components/navbar/navbar";
import { Footer } from "../../components/footer/footer";

@Component({
  selector: 'app-perfil',
  standalone: true,
  imports: [CommonModule, FormsModule, Navbar, Footer],
  templateUrl: './perfil.html',
})
export class Perfil {
  private authService = inject(AuthService);
  private usuarioService = inject(UsuarioService);
  private cdr = inject(ChangeDetectorRef);

  // Convertimos a Signals para que el HTML funcione con los ()
  usuario = signal<Usuario | null>(null);
  campoEditando = signal<keyof Usuario | null>(null);
  mostrarToast = signal(false);
  guardando = signal(false);

  // Signal computado para la inicial
  inicial = computed(() => {
    const u = this.usuario();
    return u?.nombreCompleto ? u.nombreCompleto.charAt(0).toUpperCase() : '?';
  });

  constructor() {
    effect(() => {
      const firebaseUser = this.authService.usuarioFirebase();
      if (!firebaseUser?.email) return;

      this.usuarioService.getByEmail(firebaseUser.email).subscribe({
        next: (u) => {
          this.usuario.set(u); // Usamos .set() para Signals
          this.cdr.detectChanges();
        },
        error: (err) => console.error('[PERFIL_FETCH_ERROR]:', err)
      });
    });
  }

  editar(campo: keyof Usuario) {
    this.campoEditando.set(campo);
  }

  guardar() {
    const userActual = this.usuario();
    if (!userActual?.id) return;

    this.guardando.set(true);
    this.usuarioService.update(userActual.id, userActual).subscribe({
      next: (actualizado) => {
        this.usuario.set(actualizado);
        this.campoEditando.set(null);
        this.guardando.set(false);
        this.mostrarToast.set(true);

        setTimeout(() => {
          this.mostrarToast.set(false);
          this.cdr.detectChanges();
        }, 3000);
        
        this.cdr.detectChanges();
      },
      error: () => {
        this.guardando.set(false);
        alert('[ERROR]: No se pudo sincronizar la data con el servidor.');
      }
    });
  }

  cancelar() {
    this.campoEditando.set(null);
  }
}