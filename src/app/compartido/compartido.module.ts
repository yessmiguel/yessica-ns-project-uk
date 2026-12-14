import { NgModule } from '@angular/core'

import { MinLenDirective } from './minlen.directive'

// Lo que usan varios módulos de funcionalidad
@NgModule({
  declarations: [MinLenDirective],
  exports: [MinLenDirective],
})
export class CompartidoModule {}
