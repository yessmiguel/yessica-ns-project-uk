import { HttpClient } from '@angular/common/http'
import { Injectable } from '@angular/core'
import { Observable } from 'rxjs'

import { API_URL } from '../config'
import { Libro } from './libro.model'

// Evita la página de advertencia del plan gratuito de ngrok
const OPCIONES = { headers: { 'ngrok-skip-browser-warning': '1' } }

/** Único punto de la app que habla con el web service. */
@Injectable()
export class LibrosService {
  private readonly url = `${API_URL}/libros`

  constructor(private http: HttpClient) {}

  buscar(texto: string): Observable<Libro[]> {
    return this.http.get<Libro[]>(this.url, { ...OPCIONES, params: { q: texto } })
  }

  obtenerPorId(id: number): Observable<Libro> {
    return this.http.get<Libro>(`${this.url}/${id}`, OPCIONES)
  }

  actualizar(id: number, cambios: Partial<Libro>): Observable<Libro> {
    return this.http.patch<Libro>(`${this.url}/${id}`, cambios, OPCIONES)
  }

  borrar(id: number): Observable<Libro> {
    return this.http.delete<Libro>(`${this.url}/${id}`, OPCIONES)
  }

  archivar(id: number): Observable<Libro> {
    return this.http.patch<Libro>(`${this.url}/${id}`, { archivado: true }, OPCIONES)
  }

  publicarNovedad(): Observable<Libro> {
    return this.http.post<Libro>(`${this.url}/novedad`, {}, OPCIONES)
  }
}
