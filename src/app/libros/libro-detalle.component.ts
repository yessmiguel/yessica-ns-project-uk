import { Component } from '@angular/core'
import { ActivatedRoute } from '@angular/router'
import { RouterExtensions } from '@nativescript/angular'

import { Libro } from './libro.model'
import { LibrosService } from './libros.service'

@Component({
  standalone: false,
  selector: 'LibroDetalle',
  templateUrl: './libro-detalle.component.html',
})
export class LibroDetalleComponent {
  libro: Libro
  private readonly id: number

  constructor(
    route: ActivatedRoute,
    private librosService: LibrosService,
    private routerExtensions: RouterExtensions,
  ) {
    this.id = Number(route.snapshot.params.id)
    this.cargar()
  }

  // También al volver de editar
  cargar(): void {
    this.libro = this.librosService.obtenerPorId(this.id)
  }

  onEditarTap(): void {
    this.routerExtensions.navigate(['/libros/editar', this.id])
  }

  onBackTap(): void {
    this.routerExtensions.back()
  }
}
