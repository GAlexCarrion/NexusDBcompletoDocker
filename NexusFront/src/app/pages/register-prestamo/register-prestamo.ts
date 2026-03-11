import { Component, OnInit, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { Navbar } from '../../components/navbar/navbar';
import { Footer } from '../../components/footer/footer';
import { PrestamoService } from '../../services/prestamo-service';

@Component({
  selector: 'app-register-prestamo',
  standalone: true,
  imports: [CommonModule, Navbar, Footer, RouterLink], // Agregamos los componentes faltantes
  templateUrl: './register-prestamo.html'
})
export class RegisterPrestamo implements OnInit {
  private router = inject(Router);
  private prestamoService = inject(PrestamoService);

  cargando = signal(false);
  
  // Objeto con todas las propiedades que el HTML intenta leer
  nuevoPrestamo: any = {
    usuarioId: 0,
    libroId: 0,
    tituloLibro: 'Cargando...',
    nombreUsuario: 'Cargando...',
    fechaSalida: new Date().toLocaleDateString(),
    estadoPrestamo: 'ACTIVO'
  };

  ngOnInit(): void {}

  guardarPrestamo(id: number) {
    this.cargando.set(true);
    this.prestamoService.create(this.nuevoPrestamo).subscribe({
      next: () => this.router.navigate(['/mis-prestamos/' + id]),
      error: () => this.cargando.set(false)
    });
  }

  cancelar() { this.router.navigate(['/']); }
}