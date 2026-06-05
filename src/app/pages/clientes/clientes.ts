import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ClientesService } from '../../services/clientes';

@Component({
  selector: 'app-clientes',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './clientes.html',
  styleUrl: './clientes.css'
})
export class ClientesComponent {

  clientes: any[] = [];

  nombre = '';
  email = '';

  mensaje = '';
  error = '';

  constructor(private service: ClientesService) {}

  ngOnInit() {
    this.cargarClientes();
  }

  cargarClientes() {
    this.service.obtenerClientes().subscribe({
      next: (data: any) => {
        this.clientes = data;
      },
      error: () => {
        this.error = 'Error al cargar clientes';
      }
    });
  }

  guardarCliente() {

    this.mensaje = '';
    this.error = '';

    if (!this.nombre.trim()) {
      this.error = 'Ingrese un nombre';
      return;
    }

    if (!this.email.trim()) {
      this.error = 'Ingrese un email';
      return;
    }

    const nuevoCliente = {
      nombre: this.nombre,
      email: this.email
    };

    this.service.crearCliente(nuevoCliente).subscribe({
      next: () => {
        this.mensaje = 'Cliente guardado correctamente';

        this.nombre = '';
        this.email = '';

        this.cargarClientes();
      },
      error: () => {
        this.error = 'Error al guardar cliente';
      }
    });
  }
}