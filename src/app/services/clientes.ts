import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ClientesService {

  private API = 'http://localhost:3000/clientes';

  constructor(private http: HttpClient) {}

  obtenerClientes() {
    return this.http.get(this.API);
  }

  crearCliente(cliente: any) {
    return this.http.post(this.API, cliente);
  }
}