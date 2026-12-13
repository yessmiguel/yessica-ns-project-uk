import { Component, EventEmitter, Output } from '@angular/core'

@Component({
  standalone: false,
  selector: 'buscador-libros',
  templateUrl: './buscador.component.html',
})
export class BuscadorComponent {
  @Output() buscar = new EventEmitter<string>()
  texto = ''

  onBuscarTap(): void {
    this.buscar.emit(this.texto)
  }
}
