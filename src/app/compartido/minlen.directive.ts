import { Directive, Input } from '@angular/core'
import { NG_VALIDATORS } from '@angular/forms'
import type { AbstractControl, ValidationErrors, Validator } from '@angular/forms'

// Uso en la plantilla: <TextField minlen="3" ...>
@Directive({
  standalone: false,
  selector: '[minlen]',
  providers: [{ provide: NG_VALIDATORS, useExisting: MinLenDirective, multi: true }],
})
export class MinLenDirective implements Validator {
  @Input() minlen: string

  validate(control: AbstractControl): ValidationErrors | null {
    const texto: string = (control.value || '').trim()
    // El campo vacío lo señala `required`
    return !control.value || texto.length >= Number(this.minlen || 2) ? null : { minlen: true }
  }
}
