const cors = require('cors')
const express = require('express')

const { libros, novedades } = require('./libros')

const PUERTO = 3000
const ESTADOS = ['Disponible', 'Reservado', 'Prestado']

const app = express()
app.use(cors())
app.use(express.json())

// Los ids nuevos no se repiten al reiniciar: los favoritos guardados dependen de ellos
let siguienteId = Date.now()

const alAzar = (lista) => lista[Math.floor(Math.random() * lista.length)]

// Ignora mayúsculas y tildes
const normalizar = (texto) =>
  texto.normalize('NFD').replace(/[̀-ͯ]/g, '').trim().toLowerCase()

const buscarPorId = (id) => libros.find((libro) => libro.id === Number(id))

// GET /libros?q=texto filtra por título o autor
app.get('/libros', (req, res) => {
  const buscado = normalizar(String(req.query.q ?? ''))
  res.json(
    libros.filter(
      (libro) =>
        !libro.archivado && normalizar(`${libro.titulo} ${libro.autor}`).includes(buscado),
    ),
  )
})

app.get('/libros/:id', (req, res) => {
  const libro = buscarPorId(req.params.id)
  if (!libro) {
    return res.status(404).json({ error: 'No existe el libro' })
  }
  res.json(libro)
})

app.patch('/libros/:id', (req, res) => {
  const libro = buscarPorId(req.params.id)
  if (!libro) {
    return res.status(404).json({ error: 'No existe el libro' })
  }

  // Solo se aceptan estos campos y con el tipo esperado
  const { titulo, descripcion, estado, archivado } = req.body ?? {}
  if (typeof titulo === 'string') libro.titulo = titulo
  if (typeof descripcion === 'string') libro.descripcion = descripcion
  if (ESTADOS.includes(estado)) libro.estado = estado
  if (typeof archivado === 'boolean') libro.archivado = archivado
  res.json(libro)
})

app.delete('/libros/:id', (req, res) => {
  const libro = buscarPorId(req.params.id)
  if (!libro) {
    return res.status(404).json({ error: 'No existe el libro' })
  }
  libros.splice(libros.indexOf(libro), 1)
  res.json(libro)
})

app.post('/libros/novedad', (req, res) => {
  const libro = {
    ...alAzar(novedades),
    id: siguienteId++,
    descripcion: 'Recién publicado para intercambio.',
    portada: alAzar([
      'res://portada_quijote',
      'res://portada_orgullo',
      '~/images/frankenstein.png',
      '~/images/isla.png',
    ]),
    estado: 'Disponible',
  }
  libros.unshift(libro)
  res.status(201).json(libro)
})

app.listen(PUERTO, () => console.log(`Servidor en http://localhost:${PUERTO}/libros`))
