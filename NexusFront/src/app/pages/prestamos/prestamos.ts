import { Component, OnInit, signal, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Navbar } from '../../components/navbar/navbar';
import { Footer } from '../../components/footer/footer';
import { Router } from '@angular/router';

@Component({
  selector: 'app-prestamos',
  standalone: true,
  imports: [CommonModule, Navbar, Footer],
  templateUrl: './prestamos.html'
})
export class Prestamos implements OnInit { // Asegúrate que el nombre coincida con tus rutas
  private router = inject(Router);
  
  prestamos = signal<any[]>([]);
  cargando = signal(false); 
  paginaActual = signal(1);
  itemsPorPagina = 5;

  totalPaginas = computed(() => {
    const total = Math.ceil(this.prestamos().length / this.itemsPorPagina);
    return total > 0 ? total : 1;
  });
  
  prestamosEnPagina = computed(() => {
    const inicio = (this.paginaActual() - 1) * this.itemsPorPagina;
    return this.prestamos().slice(inicio, inicio + this.itemsPorPagina);
  });

  ngOnInit(): void {
    // Simulación de carga inicial
    this.cargando.set(true);
    setTimeout(() => this.cargando.set(false), 800);
  }

  volver() { this.router.navigate(['/']); }
  
  cambiarPagina(p: number) { 
    this.paginaActual.set(p); 
  }

  getPaginas() { 
    return Array.from({ length: this.totalPaginas() }, (_, i) => i + 1); 
  }

  getEstadoClass(estado: string) {
    const base = "px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border ";
    if (estado === 'DEVUELTO') return base + "bg-emerald-500/10 text-emerald-400 border-emerald-500/20";
    if (estado === 'ATRASADO') return base + "bg-rose-500/10 text-rose-400 border-rose-500/20";
    return base + "bg-sky-500/10 text-sky-400 border-sky-500/20";
  }

  devolver(id: number) { 
    console.log('Devolviendo:', id);
  }
}