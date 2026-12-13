import { Component, ElementRef, ViewChild } from '@angular/core'
import { ActivatedRoute } from '@angular/router'
import { RouterExtensions } from '@nativescript/angular'
import { CoreTypes, Image } from '@nativescript/core'

import { Libro } from './libro.model'
import { LibrosService } from './libros.service'

@Component({
  standalone: false,
  selector: 'LibroDetalle',
  templateUrl: './libro-detalle.component.html',
})
export class LibroDetalleComponent {
  // Variable de vista #portada de la plantilla
  @ViewChild('portada') portada: ElementRef<Image>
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

  async onPortadaTap(): Promise<void> {
    const imagen = this.portada.nativeElement
    await imagen.animate({
      rotate: 360,
      duration: 800,
      curve: CoreTypes.AnimationCurve.easeInOut,
    })
    imagen.rotate = 0 // para que el siguiente toque vuelva a girar
  }

  onEditarTap(): void {
    this.routerExtensions.navigate(['/libros/editar', this.id])
  }

  onBackTap(): void {
    this.routerExtensions.back()
  }
}
