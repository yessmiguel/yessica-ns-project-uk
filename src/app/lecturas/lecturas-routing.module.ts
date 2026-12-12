import { NgModule } from '@angular/core'
import { Routes } from '@angular/router'
import { NativeScriptRouterModule } from '@nativescript/angular'

import { AcercaComponent } from './acerca.component'
import { LecturasComponent } from './lecturas.component'

const routes: Routes = [
  { path: '', component: LecturasComponent },
  { path: 'acerca', component: AcercaComponent },
]

@NgModule({
  imports: [NativeScriptRouterModule.forChild(routes)],
  exports: [NativeScriptRouterModule],
})
export class LecturasRoutingModule {}
