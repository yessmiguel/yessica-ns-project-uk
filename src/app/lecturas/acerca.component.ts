import { Component } from '@angular/core'
import { RouterExtensions } from '@nativescript/angular'

@Component({
  standalone: false,
  selector: 'Acerca',
  templateUrl: './acerca.component.html',
})
export class AcercaComponent {
  constructor(private routerExtensions: RouterExtensions) {}

  onBackTap(): void {
    this.routerExtensions.back()
  }
}
