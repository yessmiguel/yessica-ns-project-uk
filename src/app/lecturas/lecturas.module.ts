import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core'
import { NativeScriptCommonModule } from '@nativescript/angular'

import { AcercaComponent } from './acerca.component'
import { LecturasRoutingModule } from './lecturas-routing.module'
import { LecturasComponent } from './lecturas.component'
import { LecturasService } from './lecturas.service'

@NgModule({
  imports: [NativeScriptCommonModule, LecturasRoutingModule],
  declarations: [LecturasComponent, AcercaComponent],
  providers: [LecturasService],
  schemas: [NO_ERRORS_SCHEMA],
})
export class LecturasModule {}
