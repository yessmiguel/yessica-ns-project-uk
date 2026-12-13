import { Component } from '@angular/core'
import { ActivatedRoute } from '@angular/router'
import { RouterExtensions } from '@nativescript/angular'

import { LibrosService } from './libros.service'

@Component({
  standalone: false,
  selector: 'LibroEditar',
  templateUrl: './libro-editar.component.html',
})
export class LibroEditarComponent {
  private readonly id: number
  // Copias: el libro no cambia hasta pulsar Guardar
  titulo: string
  descripcion: string

  constructor(
    route: ActivatedRoute,
    private librosService: LibrosService,
    private routerExtensions: RouterExtensions,
  ) {
    this.id = Number(route.snapshot.params.id)
    const libro = librosService.obtenerPorId(this.id)
    this.titulo = libro.titulo
    this.descripcion = libro.descripcion
  }

  onGuardarTap(): void {
    this.librosService.actualizar(this.id, {
      titulo: this.titulo.trim(),
      descripcion: this.descripcion.trim(),
    })
    this.routerExtensions.back()
  }

  onBackTap(): void {
    this.routerExtensions.back()
  }
}
