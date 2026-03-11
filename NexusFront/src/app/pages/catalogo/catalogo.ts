import { CommonModule } from '@angular/common';
import { Component, OnInit, signal, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Libro } from '../../../models/libro.model';
import { LibroService } from '../../services/libro-service';
import { Navbar } from "../../components/navbar/navbar";
import { Footer } from "../../components/footer/footer";

@Component({
  selector: 'app-catalogo',
  standalone: true,
  imports: [CommonModule, FormsModule, Navbar, Footer, RouterLink],
  templateUrl: './catalogo.html',
  styleUrl: './catalogo.css',
})
export class Catalogo implements OnInit {
  private libroService = inject(LibroService);

  terminoBusqueda = '';
  libros = signal<Libro[]>([]);
  librosFiltrados = signal<Libro[]>([]);

  ngOnInit(): void {
    this.cargarLibros();
  }

  cargarLibros() {
    this.libroService.getAll().subscribe({
      next: (data) => {
        this.libros.set(data);
        this.librosFiltrados.set(data);
      },
      error: (err) => console.error('[NEXUS_CORE_ERROR]: Fallo al recuperar catálogo', err)
    });
  }

  filtrarLibros() {
    const query = this.terminoBusqueda.toLowerCase().trim();
    
    if (!query) {
      this.librosFiltrados.set(this.libros());
      return;
    }

    // Filtrado multicanal: Título o Autor
    this.librosFiltrados.set(
      this.libros().filter(libro => 
        libro.titulo.toLowerCase().includes(query) || 
        libro.autor.toLowerCase().includes(query)
      )
    );
  }
}