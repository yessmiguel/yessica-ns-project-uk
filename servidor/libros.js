// Datos iniciales. Las portadas res:// y ~/ son archivos que ya trae la app.
const libros = [
  {
    id: 1,
    titulo: 'Don Quijote de la Mancha',
    autor: 'Miguel de Cervantes',
    descripcion: 'Edición de bolsillo, con algunas notas a lápiz.',
    portada: 'res://portada_quijote',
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
    portada: '~/images/frankenstein.png',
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
    portada: 'https://picsum.photos/seed/maria/200/300',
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

// Libros que se van publicando
const novedades = [
  { titulo: 'Moby Dick', autor: 'Herman Melville' },
  { titulo: 'Emma', autor: 'Jane Austen' },
  { titulo: 'Jane Eyre', autor: 'Charlotte Brontë' },
  { titulo: 'La vorágine', autor: 'José Eustasio Rivera' },
  { titulo: 'Los miserables', autor: 'Victor Hugo' },
  { titulo: 'Crimen y castigo', autor: 'Fiódor Dostoyevski' },
]

module.exports = { libros, novedades }
