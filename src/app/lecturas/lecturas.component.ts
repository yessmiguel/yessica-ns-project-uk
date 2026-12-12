import { Component } from '@angular/core'
import { RouterExtensions } from '@nativescript/angular'
import { Application } from '@nativescript/core'
import { RadSideDrawer } from 'nativescript-ui-sidedrawer'

import { Lectura, LecturasService } from './lecturas.service'

@Component({
  standalone: false,
  selector: 'Lecturas',
  templateUrl: './lecturas.component.html',
  // La compilación elige la variante .android.css o .ios.css
  styleUrls: ['./lecturas.component.css'],
})
export class LecturasComponent {
  readonly lecturas: Lectura[]

  constructor(private routerExtensions: RouterExtensions, lecturasService: LecturasService) {
    this.lecturas = lecturasService.obtenerLecturas()
  }

  onDrawerButtonTap(): void {
    const sideDrawer = <RadSideDrawer>Application.getRootView()
    sideDrawer.showDrawer()
  }

  onAcercaTap(): void {
    this.routerExtensions.navigate(['/lecturas/acerca'])
  }
}
