import { createAction, props } from '@ngrx/store'

import { Favorito } from './favorito.model'

export const agregarFavorito = createAction(
  '[Libros] Agregar favorito',
  props<{ favorito: Favorito }>(),
)
export const quitarFavorito = createAction('[Libros] Quitar favorito', props<{ id: number }>())
export const favoritosCargados = createAction(
  '[SQLite] Favoritos cargados',
  props<{ favoritos: Favorito[] }>(),
)
