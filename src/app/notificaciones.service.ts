import { Injectable, signal } from '@angular/core'
import { firebase } from '@nativescript/firebase-core'
import '@nativescript/firebase-messaging'

import { avisar } from './avisos'

/** Firebase Cloud Messaging: token del dispositivo y aviso de las notificaciones. */
@Injectable({ providedIn: 'root' })
export class NotificacionesService {
  private readonly tokenFcm = signal('Obteniendo…')
  readonly token = this.tokenFcm.asReadonly()

  async iniciar(): Promise<void> {
    try {
      await firebase().initializeApp()
      const mensajeria = firebase().messaging()

      // Con la app abierta, la notificación se muestra en un Toast
      mensajeria.onMessage((mensaje) => {
        const { title, body } = mensaje.notification ?? ({} as any)
        avisar([title, body].filter(Boolean).join(': ') || 'Nueva notificación')
      })

      await mensajeria.requestPermission() // Android 13 pide permiso para notificar
      await mensajeria.registerDeviceForRemoteMessages()
      const token = await mensajeria.getToken()
      console.log('Token de Firebase:', token)
      this.tokenFcm.set(token)
    } catch (error) {
      console.error('No se pudo iniciar Firebase', error)
      this.tokenFcm.set('No disponible')
    }
  }
}
