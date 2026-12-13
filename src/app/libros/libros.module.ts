import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core'
import { NativeScriptCommonModule } from '@nativescript/angular'

import { LibroDetalleComponent } from './libro-detalle.component'
import { LibrosRoutingModule } from './libros-routing.module'
import { LibrosComponent } from './libros.component'

@NgModule({
  imports: [NativeScriptCommonModule, LibrosRoutingModule],
  declarations: [LibrosComponent, LibroDetalleComponent],
  schemas: [NO_ERRORS_SCHEMA],
})
export class LibrosModule {}
