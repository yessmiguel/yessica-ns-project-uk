import { createReducer, on } from '@ngrx/store'

import { Favorito } from './favorito.model'
import { agregarFavorito, favoritosCargados, quitarFavorito } from './favoritos.actions'

const sinRepetir = (lista: Favorito[], favorito: Favorito) =>
  lista.some(({ id }) => id === favorito.id) ? lista : [...lista, favorito]

export const favoritosReducer = createReducer<Favorito[]>(
  [],
  on(agregarFavorito, (lista, { favorito }) => sinRepetir(lista, favorito)),
  on(quitarFavorito, (lista, { id }) => lista.filter((favorito) => favorito.id !== id)),
  on(favoritosCargados, (lista, { favoritos }) => lista.reduce(sinRepetir, favoritos)),
)
