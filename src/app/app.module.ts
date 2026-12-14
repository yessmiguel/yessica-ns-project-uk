import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core'
import { NativeScriptHttpClientModule, NativeScriptModule } from '@nativescript/angular'
import { EffectsModule } from '@ngrx/effects'
import { StoreModule } from '@ngrx/store'
import { NativeScriptUISideDrawerModule } from 'nativescript-ui-sidedrawer/angular'

import { AppRoutingModule } from './app-routing.module'
import { AppComponent } from './app.component'
import { FavoritosAlmacen } from './estado/favoritos.almacen'
import { FavoritosEffects } from './estado/favoritos.effects'
import { favoritosReducer } from './estado/favoritos.reducer'
import { LecturaEffects } from './estado/lectura.effects'
import { lecturaReducer } from './estado/lectura.reducer'
import { LibrosService } from './libros/libros.service'
import { UsuarioService } from './usuario.service'

@NgModule({
  bootstrap: [AppComponent],
  imports: [
    AppRoutingModule,
    NativeScriptModule,
    NativeScriptHttpClientModule,
    NativeScriptUISideDrawerModule,
    StoreModule.forRoot({ favoritos: favoritosReducer, lectura: lecturaReducer }),
    EffectsModule.forRoot([FavoritosEffects, LecturaEffects]),
  ],
  declarations: [AppComponent],
  // Una sola instancia para toda la app
  providers: [LibrosService, UsuarioService, FavoritosAlmacen],
  schemas: [NO_ERRORS_SCHEMA],
})
export class AppModule {}
