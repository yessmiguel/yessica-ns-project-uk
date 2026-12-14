import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core'
import { NativeScriptCommonModule, NativeScriptRouterModule } from '@nativescript/angular'

import { FavoritosComponent } from './favoritos.component'

@NgModule({
  imports: [
    NativeScriptCommonModule,
    NativeScriptRouterModule.forChild([{ path: '', component: FavoritosComponent }]),
  ],
  declarations: [FavoritosComponent],
  schemas: [NO_ERRORS_SCHEMA],
})
export class FavoritosModule {}
