import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core'
import { NativeScriptHttpClientModule, NativeScriptModule } from '@nativescript/angular'
import { NativeScriptUISideDrawerModule } from 'nativescript-ui-sidedrawer/angular'

import { AppRoutingModule } from './app-routing.module'
import { AppComponent } from './app.component'
import { LibrosService } from './libros/libros.service'
import { UsuarioService } from './usuario.service'

@NgModule({
  bootstrap: [AppComponent],
  imports: [
    AppRoutingModule,
    NativeScriptModule,
    NativeScriptHttpClientModule,
    NativeScriptUISideDrawerModule,
  ],
  declarations: [AppComponent],
  // Una sola instancia para toda la app
  providers: [LibrosService, UsuarioService],
  schemas: [NO_ERRORS_SCHEMA],
})
export class AppModule {}
