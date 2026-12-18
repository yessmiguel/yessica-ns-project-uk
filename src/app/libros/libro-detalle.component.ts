import { ChangeDetectorRef, Component, ElementRef, ViewChild } from '@angular/core'
import { ActivatedRoute } from '@angular/router'
import { RouterExtensions } from '@nativescript/angular'
import { CoreTypes, Image } from '@nativescript/core'
import { shareText } from '@nativescript/social-share'

import { avisarSinConexion } from '../avisos'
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
    private changeDetector: ChangeDetectorRef,
  ) {
    this.id = Number(route.snapshot.params.id)
  }

  // Al entrar y al volver de editar
  cargar(): void {
    this.librosService.obtenerPorId(this.id).subscribe({
      next: (libro) => {
        this.libro = libro
        this.changeDetector.markForCheck()
      },
      error: avisarSinConexion,
    })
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

  onCompartirTap(): void {
    const { titulo, autor, estado } = this.libro
    shareText(`${titulo}, de ${autor} (${estado})`, titulo)
  }

  onVerPortadaTap(): void {
    this.routerExtensions.navigate(['/libros/portada', this.id])
  }

  onPuntoEntregaTap(): void {
    this.routerExtensions.navigate(['/libros/punto-entrega'])
  }

  onBackTap(): void {
    this.routerExtensions.back()
  }
}
