import { ChangeDetectorRef, Component } from '@angular/core'
import { ActivatedRoute } from '@angular/router'
import { RouterExtensions } from '@nativescript/angular'

import { avisarSinConexion } from '../avisos'
import { LibrosService } from './libros.service'

@Component({
  standalone: false,
  selector: 'LibroEditar',
  templateUrl: './libro-editar.component.html',
})
export class LibroEditarComponent {
  private readonly id: number
  // Copias: el libro no cambia hasta pulsar Guardar
  titulo = ''
  descripcion = ''
  cargado = false

  constructor(
    route: ActivatedRoute,
    private librosService: LibrosService,
    private routerExtensions: RouterExtensions,
    changeDetector: ChangeDetectorRef,
  ) {
    this.id = Number(route.snapshot.params.id)
    librosService.obtenerPorId(this.id).subscribe({
      next: (libro) => {
        this.titulo = libro.titulo
        this.descripcion = libro.descripcion
        this.cargado = true
        changeDetector.markForCheck()
      },
      error: avisarSinConexion,
    })
  }

  onGuardarTap(): void {
    const cambios = { titulo: this.titulo.trim(), descripcion: this.descripcion.trim() }
    this.librosService.actualizar(this.id, cambios).subscribe({
      next: () => this.routerExtensions.back(),
      error: avisarSinConexion,
    })
  }

  onBackTap(): void {
    this.routerExtensions.back()
  }
}
