import { leerAhora, lecturaCargada } from '../app/estado/lectura.actions'
import { lecturaReducer } from '../app/estado/lectura.reducer'

describe('Actions de lectura', () => {
  it('leerAhora lleva el título', () => {
    const accion = leerAhora({ titulo: 'Don Quijote' })

    expect(accion.type).toBe('[Favoritos] LeerAhora')
    expect(accion.titulo).toBe('Don Quijote')
  })

  it('lecturaCargada lleva los títulos', () => {
    const accion = lecturaCargada({ titulos: ['Don Quijote'] })

    expect(accion.type).toBe('[Ajustes] Lectura cargada')
    expect(accion.titulos).toEqual(['Don Quijote'])
  })
})

describe('lecturaReducer', () => {
  let estado: string[]

  beforeEach(() => {
    estado = ['Don Quijote']
  })

  it('empieza con la lista vacía', () => {
    expect(lecturaReducer(undefined, { type: 'otra' })).toEqual([])
  })

  it('agrega un título sin modificar el estado anterior', () => {
    const nuevo = lecturaReducer(estado, leerAhora({ titulo: 'Emma' }))

    expect(nuevo).toEqual(['Don Quijote', 'Emma'])
    expect(estado).toEqual(['Don Quijote'])
  })

  it('no repite un título', () => {
    const nuevo = lecturaReducer(estado, leerAhora({ titulo: 'Don Quijote' }))

    expect(nuevo).toEqual(['Don Quijote'])
  })

  it('pone primero los guardados y no repite', () => {
    const nuevo = lecturaReducer(estado, lecturaCargada({ titulos: ['Emma', 'Don Quijote'] }))

    expect(nuevo).toEqual(['Emma', 'Don Quijote'])
  })
})
