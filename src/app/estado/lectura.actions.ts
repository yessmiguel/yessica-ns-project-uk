import { createAction, props } from '@ngrx/store'

export const leerAhora = createAction('[Favoritos] LeerAhora', props<{ titulo: string }>())
export const lecturaCargada = createAction(
  '[Ajustes] Lectura cargada',
  props<{ titulos: string[] }>(),
)
