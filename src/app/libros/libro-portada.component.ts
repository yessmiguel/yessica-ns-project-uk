import { ChangeDetectorRef, Component } from '@angular/core'
import { ActivatedRoute } from '@angular/router'
import { RouterExtensions } from '@nativescript/angular'
import { requestCameraPermissions, takePicture } from '@nativescript/camera'
import { ImageSource } from '@nativescript/core'
import { shareImage } from '@nativescript/social-share'

import { avisar, avisarSinConexion } from '../avisos'
import { Libro } from './libro.model'
import { LibrosService } from './libros.service'

@Component({
  standalone: false,
  selector: 'LibroPortada',
  templateUrl: './libro-portada.component.html',
})
export class LibroPortadaComponent {
  libro: Libro
  foto: ImageSource
  private readonly id: number

  constructor(
    route: ActivatedRoute,
    private librosService: LibrosService,
    private routerExtensions: RouterExtensions,
    private changeDetector: ChangeDetectorRef,
  ) {
    this.id = Number(route.snapshot.params.id)
  }

  cargar(): void {
    this.librosService.obtenerPorId(this.id).subscribe({
      next: (libro) => {
        this.libro = libro
        this.changeDetector.markForCheck()
      },
      error: avisarSinConexion,
    })
  }

  // La portada puede ser un recurso de App_Resources (res://) o un archivo de la app
  onCompartirPortadaTap(): void {
    shareImage(ImageSource.fromFileOrResourceSync(this.libro.portada), {
      subject: this.libro.titulo,
    })
  }

  async onTomarFotoTap(): Promise<void> {
    try {
      const permiso = await requestCameraPermissions()
      if (!permiso.Success) {
        avisar('Sin permiso para usar la cámara')
        return
      }
      const asset = await takePicture({
        width: 800,
        height: 800,
        keepAspectRatio: true,
        saveToGallery: false,
      })
      this.foto = await ImageSource.fromAsset(asset)
      this.changeDetector.markForCheck()
      // Se comparte en cuanto la cámara entrega la foto
      this.onCompartirFotoTap()
    } catch (error) {
      console.log('No se tomó la foto', error)
    }
  }

  onCompartirFotoTap(): void {
    shareImage(this.foto, { subject: this.libro.titulo })
  }

  onBackTap(): void {
    this.routerExtensions.back()
  }
}
