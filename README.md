# Trueque de libros con NativeScript: notificaciones, cámara, mapas y pruebas (Yessica Miguel)

App para intercambiar libros entre lectores, hecha con NativeScript y Angular. Proyecto del Módulo 4 del curso; las entregas anteriores siguen en las ramas `main` (Módulo 1), `modulo-2` y `modulo-3`.

En este módulo la app recibe notificaciones de Firebase, comparte texto e imágenes, toma fotos con la cámara, muestra el punto de entrega en Google Maps y tiene pruebas de Jasmine de los *reducers* de Redux con reporte JUnit.

## Cómo ejecutar

Requisitos: Node 18 o superior, JDK 17, Android SDK (con `ANDROID_HOME` definido), un teléfono o emulador Android (7 o superior) con servicios de Google y la CLI de NativeScript.

**1. Claves propias** (no están en el repositorio, que es público)

| Para | Qué hacer |
|---|---|
| Firebase (**sin esto no compila**) | Registrar una app Android con el paquete `org.nativescript.practicanativescriptng` en [Firebase](https://console.firebase.google.com/) y guardar su `google-services.json` en `App_Resources/Android/src/` |
| Google Maps (sin esto el mapa sale en blanco) | Activar *Maps SDK for Android* en [Google Cloud](https://console.cloud.google.com/), crear una clave restringida a ese paquete y ponerla en [`nativescript_google_maps_api.xml`](App_Resources/Android/src/main/res/values/nativescript_google_maps_api.xml) |

**2. Servidor** (del Módulo 3, entrega los libros)

```sh
cd servidor
npm install
npm start          # http://localhost:3000/libros
```

**3. Conexión:** con el teléfono por USB, poner `http://localhost:3000` en [`src/app/config.ts`](src/app/config.ts) y ejecutar `adb reverse tcp:3000 tcp:3000` (hay que repetirlo si se desconecta el cable). Sin cable, `ngrok http 3000` y poner la dirección que dé ngrok.

**4. App**

```sh
npm install -g nativescript
npm install
ns run android
```

Probada en un teléfono con Android 13. No se ha probado en iOS.

## Pruebas

Con el teléfono conectado:

```sh
ns test android
```

Ejecuta 14 especificaciones de Jasmine con Karma dentro del teléfono y genera **`TESTS.xml`** (formato JUnit) en la raíz del proyecto. El comando queda a la espera de cambios: terminar con `Ctrl+C`. Las pruebas reemplazan la app instalada; para volver a la normal, `ns run android`. Si el teléfono no alcanza a Karma, `adb reverse tcp:9876 tcp:9876`.

La CLI de NativeScript marca Karma como obsoleto en favor de Vitest; aquí se usa Karma porque es lo que pide el curso (`@nativescript/unit-test-runner` 4.0).

## Cómo recorrerla

| Para | Hacer |
|---|---|
| Ver el *token* de Firebase | Menú **Settings** (también sale en la consola) |
| Probar una notificación | Aceptar el permiso, y en Firebase *Messaging* enviar un mensaje de prueba al *token* con la app abierta |
| Compartir el texto de un libro | **Libros**, tocar un libro y pulsar **Compartir** |
| Compartir la portada | En el libro, **Portada** y **Compartir portada** |
| Tomar y compartir una foto | En **Portada**, **Tomar foto** (se abre el menú de compartir) o **Compartir foto** |
| Ver el mapa | En el libro, **Punto de entrega** |
| Buscar, favoritos, «Leer ahora», nombre de usuario | Como en el Módulo 3 |

## Dónde está cada requisito

Requisitos del Módulo 4:

| # | Requisito | Dónde |
|---|---|---|
| #1 | *Token* de Firebase, con claves propias | [`notificaciones.service.ts`](src/app/notificaciones.service.ts), [`settings.component.html`](src/app/settings/settings.component.html) |
| #2 | *Toast* con las notificaciones entrantes | [`notificaciones.service.ts`](src/app/notificaciones.service.ts) (`onMessage`) |
| #3 | Compartir texto con *social-share* | [`libro-detalle.component.ts`](src/app/libros/libro-detalle.component.ts) (`onCompartirTap`) |
| #4 | Compartir una imagen con *social-share* | [`libro-portada.component.ts`](src/app/libros/libro-portada.component.ts) (`onCompartirPortadaTap`) |
| #5 | Tomar fotos con el *plugin* de cámara | [`libro-portada.component.ts`](src/app/libros/libro-portada.component.ts) (`onTomarFotoTap`) |
| #6 | Compartir la foto de la cámara | [`libro-portada.component.ts`](src/app/libros/libro-portada.component.ts) (`onCompartirFotoTap`) |
| #7 | Google Maps con cuenta propia | [`punto-entrega.component.ts`](src/app/libros/punto-entrega.component.ts), [`AndroidManifest.xml`](App_Resources/Android/src/main/AndroidManifest.xml) |
| #8 | Un *marker* en el mapa | [`punto-entrega.component.ts`](src/app/libros/punto-entrega.component.ts) (`onMapReady`) |
| #9 | *Suite* de Jasmine que prueba *reducers* de Redux | [`favoritos.reducer.spec.ts`](src/tests/favoritos.reducer.spec.ts), [`lectura.reducer.spec.ts`](src/tests/lectura.reducer.spec.ts) |
| #10 | Karma JUnit Reporter: genera el archivo de salida | [`karma.conf.js`](karma.conf.js) (`junitReporter`), `TESTS.xml` al ejecutar las pruebas |

*Plugins*: [`@nativescript/firebase-core`](https://www.npmjs.com/package/@nativescript/firebase-core) y `firebase-messaging`, [`@nativescript/social-share`](https://www.npmjs.com/package/@nativescript/social-share), [`@nativescript/camera`](https://www.npmjs.com/package/@nativescript/camera) y [`@nativescript/google-maps`](https://www.npmjs.com/package/@nativescript/google-maps).


## Capturas

| *Token* en Settings (oculto aquí) | *Toast* con la app abierta | Notificación en segundo plano |
|---|---|---|
| <img src="capturas/token.png" width="220" alt="Token de Firebase en Settings"> | <img src="capturas/toast.png" width="220" alt="Toast con la notificación"> | <img src="capturas/notificacion.png" width="220" alt="Notificación en la barra de Android"> |

| Portada | Compartir | Foto con la cámara | Punto de entrega |
|---|---|---|---|
| <img src="capturas/portada.png" width="200" alt="Pantalla Portada"> | <img src="capturas/compartir.png" width="200" alt="Menú de compartir de Android"> | <img src="capturas/camara.png" width="200" alt="Foto de un libro y botón Compartir foto"> | <img src="capturas/mapa.png" width="200" alt="Mapa de Google con un marker"> |
