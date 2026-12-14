import { Component } from '@angular/core'
import { Application } from '@nativescript/core'
import { Store } from '@ngrx/store'
import { RadSideDrawer } from 'nativescript-ui-sidedrawer'

import { avisar } from '../avisos'
import { AppState, seleccionarFavoritos } from '../estado/estado'
import { Favorito } from '../estado/favorito.model'
import { quitarFavorito } from '../estado/favoritos.actions'
import { leerAhora } from '../estado/lectura.actions'

@Component({
  standalone: false,
  selector: 'Favoritos',
  templateUrl: './favoritos.component.html',
  styleUrls: ['./favoritos.component.css'],
})
export class FavoritosComponent {
  readonly favoritos$ = this.store.select(seleccionarFavoritos)

  constructor(private store: Store<AppState>) {}

  onLeerTap({ titulo }: Favorito): void {
    this.store.dispatch(leerAhora({ titulo }))
    avisar(`«${titulo}» está en Home`)
  }

  onQuitarTap({ id }: Favorito): void {
    this.store.dispatch(quitarFavorito({ id }))
  }

  onDrawerButtonTap(): void {
    const sideDrawer = <RadSideDrawer>Application.getRootView()
    sideDrawer.showDrawer()
  }
}
