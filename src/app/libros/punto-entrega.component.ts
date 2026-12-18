import { Component } from '@angular/core'
import { registerElement, RouterExtensions } from '@nativescript/angular'
import { MapReadyEvent, MapView } from '@nativescript/google-maps'

// Habilita la etiqueta <MapView> en la plantilla
registerElement('MapView', () => MapView)

@Component({
  standalone: false,
  selector: 'PuntoEntrega',
  templateUrl: './punto-entrega.component.html',
})
export class PuntoEntregaComponent {
  readonly lat = 19.4326
  readonly lng = -99.1332

  constructor(private routerExtensions: RouterExtensions) {}

  onMapReady(event: MapReadyEvent): void {
    event.map.addMarker({
      position: { lat: this.lat, lng: this.lng },
      title: 'Punto de entrega',
      snippet: 'Zócalo, Ciudad de México',
    })
  }

  onBackTap(): void {
    this.routerExtensions.back()
  }
}
