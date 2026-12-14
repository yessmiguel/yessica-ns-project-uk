import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core'
import { NativeScriptCommonModule, NativeScriptFormsModule } from '@nativescript/angular'

import { CompartidoModule } from '../compartido/compartido.module'
import { SettingsRoutingModule } from './settings-routing.module'
import { SettingsComponent } from './settings.component'
import { UsuarioEditarComponent } from './usuario-editar.component'

@NgModule({
  imports: [
    NativeScriptCommonModule,
    NativeScriptFormsModule,
    CompartidoModule,
    SettingsRoutingModule,
  ],
  declarations: [SettingsComponent, UsuarioEditarComponent],
  schemas: [NO_ERRORS_SCHEMA],
})
export class SettingsModule {}
