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
  readonly libro: Libro

  constructor(
    route: ActivatedRoute,
    librosService: LibrosService,
    private routerExtensions: RouterExtensions,
  ) {
    this.libro = librosService.obtenerPorId(Number(route.snapshot.params.id))
  }

  onBackTap(): void {
    this.routerExtensions.back()
  }
}
