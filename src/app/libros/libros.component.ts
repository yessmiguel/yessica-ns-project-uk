import { Component } from '@angular/core'
import { RouterExtensions } from '@nativescript/angular'
import { Application, ItemEventData } from '@nativescript/core'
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
  readonly libros: Libro[]

  constructor(librosService: LibrosService, private routerExtensions: RouterExtensions) {
    this.libros = librosService.obtenerLibros()
  }

  onDrawerButtonTap(): void {
    const sideDrawer = <RadSideDrawer>Application.getRootView()
    sideDrawer.showDrawer()
  }

  onLibroTap(args: ItemEventData): void {
    this.routerExtensions.navigate(['/libros/detalle', this.libros[args.index].id])
  }
}
