import { Component } from '@angular/core';
import { Navbar } from "../../components/navbar/navbar";
import { Footer } from "../../components/footer/footer";

@Component({
  selector: 'app-nosotros',
  standalone: true, // Manteniendo el estándar moderno
  imports: [Navbar, Footer],
  templateUrl: './nosotros.html',
  styleUrl: './nosotros.css',
})
export class Nosotros {
  // Aquí podrías añadir una lista de tecnologías usadas si quisieras 
  // hacer la página aún más técnica.
}