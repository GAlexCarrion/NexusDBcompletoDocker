import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { LibroService } from '../../services/libro-service';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Libro } from '../../../models/libro.model';
import { Navbar } from "../../components/navbar/navbar";
import { Footer } from "../../components/footer/footer";

@Component({
  selector: 'app-edit-libro',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink, Navbar, Footer],
  templateUrl: './edit-libro.html',
  styleUrl: './edit-libro.css',
})
export class EditLibro implements OnInit {
  private fb = inject(FormBuilder);
  private libroService = inject(LibroService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  libroForm: FormGroup;
  mensaje: string = '';
  libroId!: number;

  constructor() {
    this.libroForm = this.fb.group({
      titulo: ['', [Validators.required, Validators.minLength(3)]],
      autor: ['', [Validators.required, Validators.minLength(3)]],
      descripcion: ['', [Validators.required, Validators.maxLength(1000)]],
      portada: ['', [Validators.required]],
      paginas: [1, [Validators.required, Validators.min(1)]],
      stock: [0, [Validators.required, Validators.min(0)]],
      archivoPdf: ['', [Validators.required]],
    });
  }

  ngOnInit(): void {
    this.libroId = Number(this.route.snapshot.paramMap.get('id'));

    if (this.libroId) {
      this.cargarDatosActivo();
    }
  }

  cargarDatosActivo(): void {
    this.libroService.getById(this.libroId).subscribe({
      next: (libro: Libro) => {
        this.libroForm.patchValue(libro);
        console.log('[SYSTEM]: Data de activo recuperada con éxito.');
      },
      error: (err) => {
        this.mensaje = 'ERR_LOAD: No se pudo recuperar el activo.';
        console.error(err);
      },
    });
  }

  onSubmit(): void {
    if (this.libroForm.valid) {
      console.log('[SYSTEM]: Iniciando protocolo de actualización...');
      
      this.libroService.update(this.libroId, this.libroForm.value).subscribe({
        next: () => {
          this.mensaje = '¡Sincronización de éxito! Datos actualizados.';
          setTimeout(() => this.router.navigate(['/catalogo']), 2000);
        },
        error: (err) => {
          this.mensaje = 'ERR_UPDATE: Fallo en la persistencia de datos.';
          console.error(err);
        },
      });
    }
  }
}