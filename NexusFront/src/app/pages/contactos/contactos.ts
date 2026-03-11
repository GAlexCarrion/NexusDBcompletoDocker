import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Footer } from "../../components/footer/footer";
import { Navbar } from "../../components/navbar/navbar";

@Component({
  selector: 'app-contactos',
  standalone: true,
  imports: [CommonModule, FormsModule, Footer, Navbar],
  templateUrl: './contactos.html',
  styleUrl: './contactos.css',
})
export class Contactos {

  enviando = signal(false);

  contacto = {
    nombre: '',
    correo: '',
    mensaje: ''
  };

  enviarFormulario() {
    this.enviando.set(true);
    
    // Simulación de transmisión de datos
    console.log('[COMMS_OUTBOUND]: Transmitiendo paquete de datos...', this.contacto);

    setTimeout(() => {
      alert('¡Transmisión completada! El núcleo procesará su mensaje en breve.');
      this.enviando.set(false);
      this.contacto = { nombre: '', correo: '', mensaje: '' };
    }, 1500);
  }
}