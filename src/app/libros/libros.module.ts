import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core'
import {
  NativeScriptCommonModule,
  NativeScriptFormsModule,
  registerElement,
} from '@nativescript/angular'

import { CompartidoModule } from '../compartido/compartido.module'
import { BuscadorComponent } from './buscador.component'
import { LibroDetalleComponent } from './libro-detalle.component'
import { LibroEditarComponent } from './libro-editar.component'
import { LibroPortadaComponent } from './libro-portada.component'
import { LibrosRoutingModule } from './libros-routing.module'
import { LibrosComponent } from './libros.component'
import { PuntoEntregaComponent } from './punto-entrega.component'

// Habilita la etiqueta <PullToRefresh> del plugin en las plantillas
registerElement(
  'PullToRefresh',
  () => require('@nativescript-community/ui-pulltorefresh').PullToRefresh,
)

@NgModule({
  imports: [
    NativeScriptCommonModule,
    NativeScriptFormsModule,
    CompartidoModule,
    LibrosRoutingModule,
  ],
  declarations: [
    LibrosComponent,
    LibroDetalleComponent,
    LibroEditarComponent,
    LibroPortadaComponent,
    PuntoEntregaComponent,
    BuscadorComponent,
  ],
  schemas: [NO_ERRORS_SCHEMA],
})
export class LibrosModule {}
