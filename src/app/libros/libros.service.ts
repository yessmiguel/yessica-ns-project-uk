import { Injectable } from '@angular/core'

import { Libro } from './libro.model'

function alAzar<T>(lista: T[]): T {
  return lista[Math.floor(Math.random() * lista.length)]
}

// Ignora mayúsculas y tildes. No se usa normalize(), que en Android no quitaba las tildes.
function normalizar(texto: string): string {
  return texto
    .trim()
    .toLowerCase()
    .replace(/[áàäâ]/g, 'a')
    .replace(/[éèëê]/g, 'e')
    .replace(/[íìïî]/g, 'i')
    .replace(/[óòöô]/g, 'o')
    .replace(/[úùüû]/g, 'u')
}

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

  private readonly archivados: Libro[] = []
  private siguienteId = this.libros.length + 1

  // Libros que van apareciendo al refrescar
  private readonly novedades = [
    { titulo: 'Moby Dick', autor: 'Herman Melville' },
    { titulo: 'Emma', autor: 'Jane Austen' },
    { titulo: 'Jane Eyre', autor: 'Charlotte Brontë' },
    { titulo: 'La vorágine', autor: 'José Eustasio Rivera' },
    { titulo: 'Los miserables', autor: 'Victor Hugo' },
    { titulo: 'Crimen y castigo', autor: 'Fiódor Dostoyevski' },
  ]

  /** Siempre devuelve un array nuevo, para que la lista se repinte. */
  buscar(texto: string): Libro[] {
    const buscado = normalizar(texto)
    return this.libros.filter((libro) =>
      normalizar(`${libro.titulo} ${libro.autor}`).includes(buscado),
    )
  }

  /** Sustituye el objeto en lugar de modificarlo, para que las vistas lo noten. */
  actualizar(id: number, cambios: Partial<Libro>): void {
    const i = this.libros.findIndex((libro) => libro.id === id)
    this.libros[i] = { ...this.libros[i], ...cambios }
  }

  borrar(id: number): void {
    const i = this.libros.findIndex((libro) => libro.id === id)
    this.libros.splice(i, 1)
  }

  archivar(id: number): void {
    const i = this.libros.findIndex((libro) => libro.id === id)
    this.archivados.push(...this.libros.splice(i, 1))
  }

  agregarAleatorio(): void {
    const portadas = [
      'res://portada_quijote',
      'res://portada_orgullo',
      '~/images/frankenstein.png',
      '~/images/isla.png',
    ]
    this.libros.unshift({
      ...alAzar(this.novedades),
      id: this.siguienteId++,
      descripcion: 'Recién publicado para intercambio.',
      portada: alAzar(portadas),
      estado: 'Disponible',
    })
  }

  obtenerPorId(id: number): Libro {
    return this.libros.find((libro) => libro.id === id)
  }
}
