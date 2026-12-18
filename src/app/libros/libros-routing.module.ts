import { NgModule } from '@angular/core'
import { Routes } from '@angular/router'
import { NativeScriptRouterModule } from '@nativescript/angular'

import { LibroDetalleComponent } from './libro-detalle.component'
import { LibroEditarComponent } from './libro-editar.component'
import { LibroPortadaComponent } from './libro-portada.component'
import { LibrosComponent } from './libros.component'
import { PuntoEntregaComponent } from './punto-entrega.component'

const routes: Routes = [
  { path: '', component: LibrosComponent },
  { path: 'detalle/:id', component: LibroDetalleComponent },
  { path: 'editar/:id', component: LibroEditarComponent },
  { path: 'portada/:id', component: LibroPortadaComponent },
  { path: 'punto-entrega', component: PuntoEntregaComponent },
]

@NgModule({
  imports: [NativeScriptRouterModule.forChild(routes)],
  exports: [NativeScriptRouterModule],
})
export class LibrosRoutingModule {}
