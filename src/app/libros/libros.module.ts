import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core'
import {
  NativeScriptCommonModule,
  NativeScriptFormsModule,
  registerElement,
} from '@nativescript/angular'

import { BuscadorComponent } from './buscador.component'
import { LibroDetalleComponent } from './libro-detalle.component'
import { LibroEditarComponent } from './libro-editar.component'
import { LibrosRoutingModule } from './libros-routing.module'
import { LibrosComponent } from './libros.component'
import { MinLenDirective } from './minlen.directive'

// Habilita la etiqueta <PullToRefresh> del plugin en las plantillas
registerElement(
  'PullToRefresh',
  () => require('@nativescript-community/ui-pulltorefresh').PullToRefresh,
)

@NgModule({
  imports: [NativeScriptCommonModule, NativeScriptFormsModule, LibrosRoutingModule],
  declarations: [
    LibrosComponent,
    LibroDetalleComponent,
    LibroEditarComponent,
    BuscadorComponent,
    MinLenDirective,
  ],
  schemas: [NO_ERRORS_SCHEMA],
})
export class LibrosModule {}
