import { createReducer, on } from '@ngrx/store'

import { leerAhora, lecturaCargada } from './lectura.actions'

export const lecturaReducer = createReducer<string[]>(
  [],
  // Cada título entra una sola vez
  on(leerAhora, (titulos, { titulo }) =>
    titulos.includes(titulo) ? titulos : [...titulos, titulo],
  ),
  on(lecturaCargada, (titulos, { titulos: guardados }) => [
    ...guardados,
    ...titulos.filter((titulo) => !guardados.includes(titulo)),
  ]),
)
