import { Component } from '@angular/core'
import { RouterExtensions } from '@nativescript/angular'
import { isAndroid } from '@nativescript/core'

@Component({
  standalone: false,
  selector: 'Acerca',
  templateUrl: './acerca.component.html',
})
export class AcercaComponent {
  mensajePlataforma = ''

  constructor(private routerExtensions: RouterExtensions) {
    // El valor se asigna solo en Android; en iOS queda vacío
    if (isAndroid) {
      this.mensajePlataforma = 'Estás usando Android'
    }
  }

  onBackTap(): void {
    this.routerExtensions.back()
  }
}
