import { ChangeDetectorRef, Component } from '@angular/core'
import { RouterExtensions } from '@nativescript/angular'
import { Application, EventData, ItemEventData } from '@nativescript/core'
import { RadSideDrawer } from 'nativescript-ui-sidedrawer'

import { Libro } from './libro.model'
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

  onDrawerButtonTap(): void {
    const sideDrawer = <RadSideDrawer>Application.getRootView()
    sideDrawer.showDrawer()
  }

  onLibroTap(args: ItemEventData): void {
    this.routerExtensions.navigate(['/libros/detalle', this.resultados[args.index].id])
  }
}
