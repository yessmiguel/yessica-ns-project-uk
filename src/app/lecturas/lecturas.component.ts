import { Component } from '@angular/core'
import { RouterExtensions } from '@nativescript/angular'
import { Application } from '@nativescript/core'
import { RadSideDrawer } from 'nativescript-ui-sidedrawer'

@Component({
  standalone: false,
  selector: 'Lecturas',
  templateUrl: './lecturas.component.html',
})
export class LecturasComponent {
  constructor(private routerExtensions: RouterExtensions) {}

  onDrawerButtonTap(): void {
    const sideDrawer = <RadSideDrawer>Application.getRootView()
    sideDrawer.showDrawer()
  }

  onAcercaTap(): void {
    this.routerExtensions.navigate(['/lecturas/acerca'])
  }
}
