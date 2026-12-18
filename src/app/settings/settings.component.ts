import { Component } from '@angular/core'
import { RouterExtensions } from '@nativescript/angular'
import { Application } from '@nativescript/core'
import { RadSideDrawer } from 'nativescript-ui-sidedrawer'

import { NotificacionesService } from '../notificaciones.service'
import { UsuarioService } from '../usuario.service'

@Component({
  standalone: false,
  selector: 'Settings',
  templateUrl: './settings.component.html',
})
export class SettingsComponent {
  constructor(
    readonly usuario: UsuarioService,
    readonly notificaciones: NotificacionesService,
    private routerExtensions: RouterExtensions,
  ) {}

  onEditarTap(): void {
    this.routerExtensions.navigate(['/settings/editar'])
  }

  onDrawerButtonTap(): void {
    const sideDrawer = <RadSideDrawer>Application.getRootView()
    sideDrawer.showDrawer()
  }
}
