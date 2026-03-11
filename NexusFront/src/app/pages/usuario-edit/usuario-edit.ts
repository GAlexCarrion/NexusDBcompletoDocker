import { CommonModule } from '@angular/common';
import { Component, OnInit, signal, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Rol } from '../../../models/usuario.model';
import { UsuarioService } from '../../services/usuario-service';
import { Navbar } from "../../components/navbar/navbar";
import { Footer } from "../../components/footer/footer";

@Component({
  selector: 'app-usuario-edit',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink, Navbar, Footer],
  templateUrl: './usuario-edit.html',
})
export class UsuarioEdit implements OnInit {
  editForm: FormGroup;
  mensaje = signal('');
  cargando = signal(false);
  usuarioId!: number;
  roles: Rol[] = ['ADMIN', 'LECTOR'];

  constructor(
    private fb: FormBuilder,
    private usuarioService: UsuarioService,
    private route: ActivatedRoute,
    private router: Router,
  ) {
    this.editForm = this.fb.group({
      email: [{ value: '', disabled: true }],
      nombreCompleto: ['', [Validators.required]],
      ocupacion: [''],
      edad: [0, [Validators.required, Validators.min(0)]],
      intereses: [''],
      rol: ['', [Validators.required]],
    });
  }

  ngOnInit(): void {
    this.usuarioId = Number(this.route.snapshot.paramMap.get('id'));
    if (this.usuarioId) {
      this.usuarioService.getById(this.usuarioId).subscribe({
        next: (usuario) => this.editForm.patchValue(usuario),
        error: () => this.mensaje.set('SYS_ERROR: Fallo al recuperar entidad'),
      });
    }
  }

  onSubmit() {
    if (this.editForm.valid) {
      this.cargando.set(true);
      const datosActualizados = this.editForm.getRawValue();
      this.usuarioService.update(this.usuarioId, datosActualizados).subscribe({
        next: () => {
          this.mensaje.set('SYS_SUCCESS: Registro actualizado');
          setTimeout(() => this.router.navigate(['/usuarios']), 1500);
        },
        error: (err: any) => {
          this.cargando.set(false);
          this.mensaje.set('SYS_CRITICAL_FAILURE: ' + err.status);
        },
      });
    }
  }
}