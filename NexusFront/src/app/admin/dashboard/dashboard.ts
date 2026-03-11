import {
  Component,
  computed,
  CUSTOM_ELEMENTS_SCHEMA,
  effect,
  inject,
  OnInit,
  signal,
} from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth-service';
import { UsuarioService } from '../../services/usuario-service';
import { LibroService } from '../../services/libro-service';
import { PrestamoService } from '../../services/prestamo-service';
import { Usuario } from '../../../models/usuario.model';
import { Libro } from '../../../models/libro.model';
import { Prestamo } from '../../../models/prestamo.model';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA], // Permite <nexus-dashboard>
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit {
  
  // Inicialización del Micro-frontend de Estadísticas con la nueva marca Nexus
  ngOnInit() {
    if (!document.querySelector('script[src*="nexus-stats"]')) {
      const script = document.createElement('script');
      // Apuntamos al nuevo bundle de NexusStats levantado por Docker
      script.src = 'http://localhost:5173/nexus-stats.js'; 
      script.type = 'module';
      document.head.appendChild(script);
      console.log('NexusDB System: Analytics module loaded.');
    }
  }

  private authService = inject(AuthService);
  private usuarioService = inject(UsuarioService);
  private libroService = inject(LibroService);
  private prestamoService = inject(PrestamoService);
  private router = inject(Router);

  seccionActiva = signal<'estadisticas' | 'usuarios' | 'libros' | 'prestamos'>('estadisticas');

  usuarioDB = signal<Usuario | null>(null);
  usuarios = signal<Usuario[]>([]);
  libros = signal<Libro[]>([]);
  prestamos = signal<Prestamo[]>([]);
  cargando = signal(true);
  busquedaPrestamo = signal('');

  // Estadísticas operativas (Computed Signals)
  totalUsuarios = computed(() => this.usuarios().length);
  totalLibros = computed(() => this.libros().length);
  totalPrestamos = computed(() => this.prestamos().length);
  prestamosActivos = computed(
    () => this.prestamos().filter((p) => p.estadoPrestamo === 'ACTIVO').length,
  );
  prestamosDevueltos = computed(
    () => this.prestamos().filter((p) => p.estadoPrestamo === 'DEVUELTO').length,
  );

  constructor() {
    effect(() => {
      const user = this.authService.usuarioFirebase();
      if (user === undefined) return;
      if (!user) {
        this.router.navigate(['/login']);
        return;
      }

      if (user.email) {
        this.usuarioService.getByEmail(user.email).subscribe({
          next: (u) => this.usuarioDB.set(u),
        });
      }
    });

    this.cargarTodo();
  }

  cargarTodo() {
    this.usuarioService.getAll().subscribe({ next: (data) => this.usuarios.set(data) });
    this.libroService.getAll().subscribe({ next: (data) => this.libros.set(data) });
    this.prestamoService.getAll().subscribe({
      next: (data) => {
        this.prestamos.set(data);
        this.cargando.set(false);
      },
    });
  }

  eliminarUsuario(id: number | undefined) {
    if (!id) return;
    if (confirm('NexusDB Security: ¿Confirmar eliminación definitiva del usuario?')) {
      this.usuarioService.delete(id).subscribe({
        next: () => this.usuarios.update((list) => list.filter((u) => u.id !== id)),
      });
    }
  }

  eliminarLibro(id: number | undefined) {
    if (!id) return;
    if (confirm('NexusDB Inventory: ¿Dar de baja este activo del catálogo?')) {
      this.libroService.delete(id).subscribe({
        next: () => this.libros.update((list) => list.filter((l) => l.id !== id)),
      });
    }
  }

  devolverPrestamo(id: number | undefined) {
    if (!id) return;
    this.prestamoService.devolver(id).subscribe({
      next: () =>
        this.prestamos.update((list) =>
          list.map((p) => (p.id === id ? { ...p, estadoPrestamo: 'DEVUELTO' } : p)),
        ),
    });
  }

  // Clases adaptadas al Industrial Dark Mode de NexusDB
  getEstadoClass(estado: string): string {
    const base = 'text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest border ';
    switch (estado) {
      case 'ACTIVO':
        return base + 'bg-blue-900/30 text-blue-400 border-blue-800';
      case 'DEVUELTO':
        return base + 'bg-emerald-900/30 text-emerald-400 border-emerald-800';
      case 'ATRASADO':
        return base + 'bg-rose-900/30 text-rose-400 border-rose-800';
      default:
        return base + 'bg-slate-800 text-slate-500 border-slate-700';
    }
  }

  prestamosFiltrados = computed(() => {
    const termino = this.busquedaPrestamo().toLowerCase().trim();
    if (!termino) return this.prestamos();
    return this.prestamos().filter((p) => p.nombreUsuario.toLowerCase().includes(termino));
  });

  logout() {
    this.authService.logout().subscribe(() => this.router.navigate(['/login']));
  }
}