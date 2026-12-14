import { Toasty } from '@triniwiz/nativescript-toasty'

export function avisar(texto: string): void {
  new Toasty({ text: texto }).show()
}

export function avisarSinConexion(error: unknown): void {
  console.error(error)
  avisar('No se pudo conectar con el servidor')
}
