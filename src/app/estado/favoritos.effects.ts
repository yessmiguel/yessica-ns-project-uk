import { inject, Injectable } from '@angular/core'
import { Actions, createEffect, ofType } from '@ngrx/effects'
import { EMPTY, from, Observable } from 'rxjs'
import { catchError, concatMap, map } from 'rxjs/operators'

import { avisar } from '../avisos'
import { agregarFavorito, favoritosCargados, quitarFavorito } from './favoritos.actions'
import { FavoritosAlmacen } from './favoritos.almacen'

// Sin esto, un fallo de la base detendría el effect
const avisarFallo = <T>() =>
  catchError<T, Observable<T>>((error) => {
    console.error(error)
    avisar('No se pudo acceder a los favoritos')
    return EMPTY
  })

@Injectable()
export class FavoritosEffects {
  private readonly actions$ = inject(Actions)
  private readonly almacen = inject(FavoritosAlmacen)

  cargar$ = createEffect(() =>
    from(this.almacen.listar()).pipe(
      map((favoritos) => favoritosCargados({ favoritos })),
      avisarFallo(),
    ),
  )

  agregar$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(agregarFavorito),
        concatMap(({ favorito }) => from(this.almacen.agregar(favorito)).pipe(avisarFallo())),
      ),
    { dispatch: false },
  )

  quitar$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(quitarFavorito),
        concatMap(({ id }) => from(this.almacen.quitar(id)).pipe(avisarFallo())),
      ),
    { dispatch: false },
  )
}
