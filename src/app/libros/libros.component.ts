import { ChangeDetectorRef, Component } from '@angular/core'
import { RouterExtensions } from '@nativescript/angular'
import {
  Application,
  Color,
  CoreTypes,
  Dialogs,
  EventData,
  GestureEventData,
  ItemEventData,
  View,
} from '@nativescript/core'
import { Toasty } from '@triniwiz/nativescript-toasty'
import { RadSideDrawer } from 'nativescript-ui-sidedrawer'

import { EstadoLibro, Libro } from './libro.model'
import { LibrosService } from './libros.service'

@Component({
  standalone: false,
  selector: 'Libros',
  templateUrl: './libros.component.html',
  styleUrls: ['./libros.component.css'],
})
export class LibrosComponent {
  resultados: Libro[]
  private texto = ''

  constructor(
    private librosService: LibrosService,
    private routerExtensions: RouterExtensions,
    private changeDetector: ChangeDetectorRef,
  ) {
    this.resultados = librosService.buscar(this.texto)
  }

  onBuscar(texto: string): void {
    this.texto = texto
    this.actualizar()
  }

  /** También al volver de otra pantalla, para mostrar lo editado. */
  actualizar(): void {
    this.resultados = this.librosService.buscar(this.texto)
  }

  onRefrescar(args: EventData): void {
    const pullToRefresh = <any>args.object
    // Simula la espera de un servicio remoto
    setTimeout(() => {
      this.librosService.agregarAleatorio()
      this.actualizar()
      pullToRefresh.refreshing = false
      this.changeDetector.markForCheck() // con OnPush, un setTimeout no repinta solo
    }, 1500)
  }

  async onEstadoTap(libro: Libro): Promise<void> {
    const estados: EstadoLibro[] = ['Disponible', 'Reservado', 'Prestado']
    const opcion = (await Dialogs.action({
      title: libro.titulo,
      cancelButtonText: 'Cancelar',
      actions: estados,
    })) as EstadoLibro
    if (!estados.includes(opcion) || opcion === libro.estado) {
      return
    }

    this.librosService.actualizar(libro.id, { estado: opcion })
    this.repintar()
    new Toasty({ text: `Estado actualizado: ${opcion}` }).show()
  }

  onOpcionesTap(): void {
    new Toasty({ text: 'Mantén pulsado para borrar o archivar' }).show()
  }

  async onOpcionesLongPress(args: GestureEventData, libro: Libro): Promise<void> {
    await this.destellar(args.object as View)

    const opcion = await Dialogs.action({
      title: libro.titulo,
      cancelButtonText: 'Cancelar',
      actions: ['borrar', 'archivar'],
    })
    let mensaje: string
    if (opcion === 'borrar') {
      this.librosService.borrar(libro.id)
      mensaje = 'Se eliminó el libro'
    } else if (opcion === 'archivar') {
      this.librosService.archivar(libro.id)
      mensaje = 'Se archivó el libro'
    } else {
      return
    }

    this.repintar()
    await Dialogs.alert({ title: libro.titulo, message: mensaje, okButtonText: 'Aceptar' })
  }

  /** Cambia el color del icono, con retardo, y lo devuelve al original. */
  private async destellar(icono: View): Promise<void> {
    await icono.animate({
      backgroundColor: new Color('#ffb300'),
      delay: 200,
      duration: 300,
      curve: CoreTypes.AnimationCurve.easeInOut,
    })
    await icono.animate({ backgroundColor: new Color('transparent'), duration: 300 })
  }

  // Tras un diálogo no hay evento de la vista: con OnPush hay que avisar
  private repintar(): void {
    this.actualizar()
    this.changeDetector.markForCheck()
  }

  onDrawerButtonTap(): void {
    const sideDrawer = <RadSideDrawer>Application.getRootView()
    sideDrawer.showDrawer()
  }

  onLibroTap(args: ItemEventData): void {
    this.routerExtensions.navigate(['/libros/detalle', this.resultados[args.index].id])
  }
}
