import { Injectable, signal } from '@angular/core'
import { ApplicationSettings } from '@nativescript/core'

const CLAVE = 'nombreUsuario'

/** Nombre de usuario persistente; la signal repinta las vistas que lo muestran. */
@Injectable()
export class UsuarioService {
  private readonly nombre = signal(ApplicationSettings.getString(CLAVE, 'Sin nombre'))
  readonly nombreUsuario = this.nombre.asReadonly()

  guardar(nombre: string): void {
    ApplicationSettings.setString(CLAVE, nombre)
    this.nombre.set(nombre)
  }
}
