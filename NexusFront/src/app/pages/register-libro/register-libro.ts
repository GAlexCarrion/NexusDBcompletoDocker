import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { LibroService } from '../../services/libro-service';
import { Navbar } from "../../components/navbar/navbar";
import { Footer } from "../../components/footer/footer";

@Component({
  selector: 'app-register-libro',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, Navbar, Footer],
  templateUrl: './register-libro.html',
})
export class RegisterLibro implements OnInit {
  private fb = inject(FormBuilder);
  private libroService = inject(LibroService);

  libroForm: FormGroup;
  mensaje: string = '';

  constructor() {
    this.libroForm = this.fb.group({
      titulo: ['', [Validators.required, Validators.minLength(3)]],
      autor: ['', [Validators.required, Validators.minLength(5)]],
      descripcion: ['', [Validators.required, Validators.maxLength(500)]],
      portada: ['', [Validators.required]],
      paginas: [1, [Validators.required, Validators.min(1)]],
      stock: [1, [Validators.required, Validators.min(1)]],
      archivoPdf: ['', [Validators.required]]
    });
  }

  ngOnInit(): void {}

  onSubmit(): void {
    if (this.libroForm.valid) {
      this.libroService.create(this.libroForm.value).subscribe({
        next: () => {
          this.mensaje = 'SYS_SUCCESS: Libro indexado correctamente.';
          // Reiniciamos pero manteniendo los valores por defecto coherentes
          this.libroForm.reset({ 
            paginas: 1, 
            stock: 1 
          });
          
          // Limpiar mensaje tras 4 segundos
          setTimeout(() => this.mensaje = '', 4000);
        },
        error: (err) => {
          this.mensaje = 'SYS_ERROR: Fallo en la persistencia de datos.';
          console.error('[DATABASE_ERROR]:', err);
        }
      });
    }
  }
}