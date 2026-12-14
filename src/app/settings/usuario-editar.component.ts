import { Component } from '@angular/core'
import { RouterExtensions } from '@nativescript/angular'

import { UsuarioService } from '../usuario.service'

@Component({
  standalone: false,
  selector: 'UsuarioEditar',
  templateUrl: './usuario-editar.component.html',
})
export class UsuarioEditarComponent {
  nombre: string

  constructor(
    private usuario: UsuarioService,
    private routerExtensions: RouterExtensions,
  ) {
    const actual = usuario.nombreUsuario()
    this.nombre = actual === 'Sin nombre' ? '' : actual
  }

  onGuardarTap(): void {
    this.usuario.guardar(this.nombre.trim())
    this.routerExtensions.back()
  }

  onBackTap(): void {
    this.routerExtensions.back()
  }
}
