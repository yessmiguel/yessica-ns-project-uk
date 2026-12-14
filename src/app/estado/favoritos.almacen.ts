import { Injectable } from '@angular/core'
import { openOrCreate } from '@nativescript-community/sqlite'

import { Favorito } from './favorito.model'

/** Favoritos en SQLite. */
@Injectable()
export class FavoritosAlmacen {
  private readonly db = openOrCreate('favoritos.db')
  private readonly lista = this.db.execute(
    'CREATE TABLE IF NOT EXISTS favoritos (id INTEGER PRIMARY KEY, titulo TEXT, autor TEXT, portada TEXT)',
  )

  async listar(): Promise<Favorito[]> {
    await this.lista
    return (await this.db.select('SELECT id, titulo, autor, portada FROM favoritos')) as Favorito[]
  }

  async agregar({ id, titulo, autor, portada }: Favorito): Promise<void> {
    await this.lista
    await this.db.execute(
      'INSERT OR REPLACE INTO favoritos (id, titulo, autor, portada) VALUES (?, ?, ?, ?)',
      [id, titulo, autor, portada],
    )
  }

  async quitar(id: number): Promise<void> {
    await this.lista
    await this.db.execute('DELETE FROM favoritos WHERE id = ?', [id])
  }
}
