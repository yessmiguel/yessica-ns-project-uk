import { Favorito } from '../app/estado/favorito.model'
import { agregarFavorito, favoritosCargados, quitarFavorito } from '../app/estado/favoritos.actions'
import { favoritosReducer } from '../app/estado/favoritos.reducer'

const quijote: Favorito = { id: 1, titulo: 'Don Quijote', autor: 'Cervantes', portada: '' }
const orgullo: Favorito = { id: 2, titulo: 'Orgullo y prejuicio', autor: 'Austen', portada: '' }

describe('Actions de favoritos', () => {
  it('agregarFavorito lleva el favorito', () => {
    const accion = agregarFavorito({ favorito: quijote })

    expect(accion.type).toBe('[Libros] Agregar favorito')
    expect(accion.favorito).toEqual(quijote)
  })

  it('quitarFavorito lleva el id', () => {
    const accion = quitarFavorito({ id: 1 })

    expect(accion.type).toBe('[Libros] Quitar favorito')
    expect(accion.id).toBe(1)
  })

  it('favoritosCargados lleva la lista', () => {
    const accion = favoritosCargados({ favoritos: [quijote] })

    expect(accion.type).toBe('[SQLite] Favoritos cargados')
    expect(accion.favoritos).toEqual([quijote])
  })
})

describe('favoritosReducer', () => {
  let estado: Favorito[]

  beforeEach(() => {
    estado = [quijote]
  })

  it('empieza con la lista vacía', () => {
    expect(favoritosReducer(undefined, { type: 'otra' })).toEqual([])
  })

  it('agrega un favorito sin modificar el estado anterior', () => {
    const nuevo = favoritosReducer(estado, agregarFavorito({ favorito: orgullo }))

    expect(nuevo).toEqual([quijote, orgullo])
    expect(estado).toEqual([quijote])
  })

  it('no repite un favorito', () => {
    const nuevo = favoritosReducer(estado, agregarFavorito({ favorito: quijote }))

    expect(nuevo).toEqual([quijote])
  })

  it('quita un favorito por su id', () => {
    const nuevo = favoritosReducer(estado, quitarFavorito({ id: 1 }))

    expect(nuevo).toEqual([])
  })

  it('une los guardados con los que ya había, sin repetir', () => {
    const nuevo = favoritosReducer(estado, favoritosCargados({ favoritos: [orgullo, quijote] }))

    expect(nuevo).toEqual([orgullo, quijote])
  })
})
