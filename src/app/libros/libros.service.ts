import { Injectable } from '@angular/core'

import { Libro } from './libro.model'

// Datos en memoria; en el módulo 3 vendrán de un API
@Injectable()
export class LibrosService {
  private readonly libros: Libro[] = [
    {
      id: 1,
      titulo: 'Don Quijote de la Mancha',
      autor: 'Miguel de Cervantes',
      descripcion: 'Edición de bolsillo, con algunas notas a lápiz.',
      portada: 'res://portada_quijote', // App_Resources
      estado: 'Disponible',
    },
    {
      id: 2,
      titulo: 'Orgullo y prejuicio',
      autor: 'Jane Austen',
      descripcion: 'Tapa blanda en buen estado.',
      portada: 'res://portada_orgullo',
      estado: 'Reservado',
    },
    {
      id: 3,
      titulo: 'Frankenstein',
      autor: 'Mary Shelley',
      descripcion: 'Leído una vez, como nuevo.',
      portada: '~/images/frankenstein.png', // carpeta de la app
      estado: 'Disponible',
    },
    {
      id: 4,
      titulo: 'La isla del tesoro',
      autor: 'Robert Louis Stevenson',
      descripcion: 'Edición juvenil con ilustraciones.',
      portada: '~/images/isla.png',
      estado: 'Prestado',
    },
    {
      id: 5,
      titulo: 'María',
      autor: 'Jorge Isaacs',
      descripcion: 'Ejemplar antiguo, con el lomo gastado.',
      portada: 'https://picsum.photos/seed/maria/200/300', // URL pública
      estado: 'Disponible',
    },
    {
      id: 6,
      titulo: 'Drácula',
      autor: 'Bram Stoker',
      descripcion: 'Tapa dura, sin marcas.',
      portada: 'https://picsum.photos/seed/dracula/200/300',
      estado: 'Disponible',
    },
  ]

  obtenerLibros(): Libro[] {
    return this.libros
  }

  obtenerPorId(id: number): Libro {
    return this.libros.find((libro) => libro.id === id)
  }
}
