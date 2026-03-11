import { Component, inject, signal, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { LibroService } from '../../services/libro-service';
import { Libro } from '../../../models/libro.model';
import { AuthService } from '../../services/auth-service';
import { Navbar } from "../../components/navbar/navbar";
import { Footer } from "../../components/footer/footer";
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-detalle-libro',
  standalone: true,
  templateUrl: './detalle-libro.html',
  styleUrl: './detalle-libro.css',
  imports: [CommonModule, Navbar, Footer]
})
export class DetalleLibro implements OnInit {

  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private libroService = inject(LibroService);
  private authService = inject(AuthService);

  libro = signal<Libro | null>(null);
  cargando = signal(false);
  mensaje = signal<string | null>(null);

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.cargarDetallesActivo(+id);
    }
  }

  cargarDetallesActivo(id: number) {
    this.libroService.getById(id).subscribe({
      next: (data) => {
        this.libro.set(data);
        this.registrarVisualizacion(id);
      },
      error: (err) => {
        console.error('[CORE_ERROR]: Fallo en recuperación de activo', err);
        this.mensaje.set('⚠ Error crítico al cargar el archivo');
      }
    });
  }

  private registrarVisualizacion(id: number) {
    this.libroService.incrementarVistas(id).subscribe({
      next: (libroActualizado) => this.libro.set(libroActualizado),
      error: () => {
        // Fallback local si el endpoint falla
        this.libro.update(l => l ? { ...l, vistasTotales: (l.vistasTotales || 0) + 1 } : null);
      }
    });
  }

  solicitarPrestamo() {
    const activo = this.libro();
    const token = this.authService.obtenerEmailActual();

    if (!token) {
      this.mensaje.set("⚠ Autenticación requerida para esta acción");
      setTimeout(() => this.router.navigate(['/login']), 2000);
      return;
    }

    if (activo && activo.stock > 0) {
      this.cargando.set(true);
      // Redirección al protocolo de registro de préstamo
      setTimeout(() => {
        this.router.navigate(['/register-prestamo', activo.id]);
      }, 800);
    }
  }
}