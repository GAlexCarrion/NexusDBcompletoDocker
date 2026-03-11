import { CommonModule } from '@angular/common';
import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Usuario } from '../../../models/usuario.model';
import { UsuarioService } from '../../services/usuario-service';

@Component({
  selector: 'app-lista-usuarios',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './lista-usuarios.html',
  styleUrl: './lista-usuarios.css',
})
export class ListaUsuarios implements OnInit {
  private usuarioService = inject(UsuarioService);

  usuarios = signal<Usuario[]>([]);
  terminoBusqueda = signal('');
  paginaActual = signal(1);
  itemsPorPagina = 8; // Ajustado para un grid más limpio

  usuariosFiltrados = computed(() => {
    const termino = this.terminoBusqueda().toLowerCase().trim();
    if (!termino) return this.usuarios();

    return this.usuarios().filter(
      (u) =>
        u.nombreCompleto.toLowerCase().includes(termino) || 
        u.email.toLowerCase().includes(termino),
    );
  });

  usuariosPaginados = computed(() => {
    const inicio = (this.paginaActual() - 1) * this.itemsPorPagina;
    const fin = inicio + this.itemsPorPagina;
    return this.usuariosFiltrados().slice(inicio, fin);
  });

  totalPaginas = computed(() => 
    Math.max(1, Math.ceil(this.usuariosFiltrados().length / this.itemsPorPagina))
  );

  ngOnInit() {
    this.cargarUsuarios();
  }

  cargarUsuarios() {
    this.usuarioService.getAll().subscribe({
      next: (data) => this.usuarios.set(data),
      error: (err) => console.error('[DATA_FETCH_ERROR]:', err),
    });
  }

  eliminarUsuario(id: number | undefined) {
    if (!id) return;
    
    // Un confirm un poco más descriptivo para el admin
    const confirmacion = confirm(`[ADVERTENCIA]: ¿Proceder con la purga del nodo ID:${id}? Esta acción es irreversible.`);
    
    if (confirmacion) {
      this.usuarioService.delete(id).subscribe({
        next: () => {
          this.usuarios.set(this.usuarios().filter((u) => u.id !== id));
          console.log(`[SYSTEM]: Nodo ${id} purgado exitosamente.`);
        },
      });
    }
  }

  cambiarPagina(p: number) {
    if (p >= 1 && p <= this.totalPaginas()) {
      this.paginaActual.set(p);
    }
  }
}