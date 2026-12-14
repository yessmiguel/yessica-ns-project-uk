import { Favorito } from './favorito.model'

export interface AppState {
  favoritos: Favorito[]
  lectura: string[]
}

export const seleccionarFavoritos = (estado: AppState) => estado.favoritos
export const seleccionarLectura = (estado: AppState) => estado.lectura
