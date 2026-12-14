import { inject, Injectable } from '@angular/core'
import { ApplicationSettings } from '@nativescript/core'
import { Actions, createEffect, ofType } from '@ngrx/effects'
import { Store } from '@ngrx/store'
import { of } from 'rxjs'
import { tap, withLatestFrom } from 'rxjs/operators'

import { AppState, seleccionarLectura } from './estado'
import { leerAhora, lecturaCargada } from './lectura.actions'

const CLAVE = 'lectura'

/** Conserva el listado de «Leer ahora» entre ejecuciones. */
@Injectable()
export class LecturaEffects {
  private readonly actions$ = inject(Actions)
  private readonly store = inject<Store<AppState>>(Store)

  cargar$ = createEffect(() =>
    of(lecturaCargada({ titulos: JSON.parse(ApplicationSettings.getString(CLAVE, '[]')) })),
  )

  guardar$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(leerAhora),
        withLatestFrom(this.store.select(seleccionarLectura)),
        tap(([, titulos]) => ApplicationSettings.setString(CLAVE, JSON.stringify(titulos))),
      ),
    { dispatch: false },
  )
}
