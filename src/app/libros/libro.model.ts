export type EstadoLibro = 'Disponible' | 'Reservado' | 'Prestado'

export interface Libro {
  id: number
  titulo: string
  autor: string
  descripcion: string
  portada: string
  estado: EstadoLibro
}

/** Libro tal como se pinta en el listado. */
export interface LibroEnLista extends Libro {
  favorito: boolean
}
