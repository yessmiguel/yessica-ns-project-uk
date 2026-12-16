# Trueque de libros con NativeScript, Express y Redux (Yessica Miguel)

App para intercambiar libros entre lectores, hecha con NativeScript y Angular. Proyecto del Módulo 3 del curso; las entregas anteriores siguen en las ramas `main` (Módulo 1) y `modulo-2` (Módulo 2).

Los libros llegan de un *web service* Express (carpeta [`servidor/`](servidor/)). La app permite buscarlos, guardarlos como favoritos, marcarlos para «Leer ahora», editar el nombre de usuario y, como en el Módulo 2, editar un libro, cambiar su estado, archivarlo o borrarlo.

## Cómo ejecutar

Requisitos: Node 18 o superior, JDK 17, Android SDK (con `ANDROID_HOME` definido), un emulador o teléfono Android (7 o superior), la CLI de NativeScript y [ngrok](https://ngrok.com/).

**1. Servidor**

```sh
cd servidor
npm install
npm start          # http://localhost:3000/libros?q=quijote
```

**2. Túnel**, en otra terminal (la primera vez, `ngrok config add-authtoken <token>`):

```sh
ngrok http 3000
```

**3. App:** poner la dirección que da ngrok en [`src/app/config.ts`](src/app/config.ts) (`API_URL`, sin barra final) y ejecutar:

```sh
npm install -g nativescript
npm install
ns run android
```

Sin ngrok, con el teléfono por USB, se puede dejar `http://localhost:3000` y ejecutar `adb reverse tcp:3000 tcp:3000`.

Probada en un teléfono con Android 13. No se ha probado en iOS.

## Cómo recorrerla

| Para | Hacer |
|---|---|
| Buscar | **Libros**: escribir un título o autor y pulsar **Buscar** (filtra el servidor, sin distinguir mayúsculas ni tildes) |
| Guardar un favorito | Tocar la **estrella** de un libro |
| Ver los favoritos | Menú **Favoritos** |
| Leer ahora | En un favorito, pulsar **Leer ahora**; aparece en **Home** |
| Cambiar el nombre de usuario | **Settings** y el botón del lápiz |
| Refrescar | Deslizar la lista hacia abajo: el servidor publica un libro nuevo |
| Ver y editar un libro | Tocar el libro y luego **Editar** |
| Cambiar el estado | Tocar el icono de **etiqueta** |
| Borrar o archivar | **Mantener pulsado** el icono de la caja |

## Dónde está cada requisito

Requisitos del Módulo 3:

| # | Requisito | Dónde |
|---|---|---|
| #1 | Aplicación Express con un *web service* GET filtrado por *query string* | [`server.js`](servidor/server.js): `GET /libros?q=` |
| #2 | Listado con caja de texto y botón que filtra | [`buscador.component.html`](src/app/libros/buscador.component.html), [`libros.component.ts`](src/app/libros/libros.component.ts) (`onBuscar`) |
| #3 | Variable para la URL de ngrok y conexión HTTP desde un *service* | [`config.ts`](src/app/config.ts), [`libros.service.ts`](src/app/libros/libros.service.ts) (`buscar`) |
| #4 | *Service* de Angular que hace las solicitudes HTTP | [`libros.service.ts`](src/app/libros/libros.service.ts) |
| #5 | *Settings* que lee el nombre de usuario persistente | Almacenamiento: **`ApplicationSettings`** (AppSettings) de NativeScript. [`usuario.service.ts`](src/app/usuario.service.ts), [`settings.component.html`](src/app/settings/settings.component.html) |
| #6 | Pantalla para editar el nombre | [`usuario-editar.component.ts`](src/app/settings/usuario-editar.component.ts) |
| #7 | Icono para guardar favorito en el listado | [`libros.component.html`](src/app/libros/libros.component.html), `onFavoritoTap` en [`libros.component.ts`](src/app/libros/libros.component.ts) |
| #8 | Sección «Favoritos» | [`favoritos.component.html`](src/app/favoritos/favoritos.component.html) |
| #9 | «Leer ahora», que despacha una *action* al *store* | [`favoritos.component.ts`](src/app/favoritos/favoritos.component.ts) (`onLeerTap`), [`lectura.actions.ts`](src/app/estado/lectura.actions.ts), [`lectura.reducer.ts`](src/app/estado/lectura.reducer.ts) |
| #10 | Listado en la pantalla principal, actualizado con `select` | [`home.component.ts`](src/app/home/home.component.ts), [`home.component.html`](src/app/home/home.component.html) |

## Almacenamiento del nombre de usuario (`#5` y `#6`)

Se usa **`ApplicationSettings`** de `@nativescript/core` (el «AppSettings» de la rúbrica), no `localStorage` ni `sessionStorage`. Es el almacén clave-valor nativo: `SharedPreferences` en Android y `NSUserDefaults` en iOS. La clave es `nombreUsuario` y el valor se conserva al cerrar la app.

```ts
ApplicationSettings.getString('nombreUsuario', 'Sin nombre') // leer
ApplicationSettings.setString('nombreUsuario', nombre)       // guardar
```

## Además

- **Base de datos:** los favoritos se guardan en SQLite ([`favoritos.almacen.ts`](src/app/estado/favoritos.almacen.ts)) desde un [*effect*](src/app/estado/favoritos.effects.ts).
- **«Leer ahora» persistente:** el listado de Home se guarda con `ApplicationSettings` ([`lectura.effects.ts`](src/app/estado/lectura.effects.ts)).
- **Del Módulo 2:** *pull to refresh*, detalle, edición con [validador propio](src/app/compartido/minlen.directive.ts), diálogos, *toast*, gestos, animaciones y pantalla de inicio propia.
- **Servidor:** guarda los libros en memoria; al reiniciarlo vuelven los iniciales. Además de GET tiene `PATCH`, `DELETE` y `POST` para editar, borrar y publicar.

*Plugins* y librerías: [NgRx](https://ngrx.io/), [`@nativescript-community/sqlite`](https://www.npmjs.com/package/@nativescript-community/sqlite), [`@nativescript-community/ui-pulltorefresh`](https://www.npmjs.com/package/@nativescript-community/ui-pulltorefresh) y [`@triniwiz/nativescript-toasty`](https://www.npmjs.com/package/@triniwiz/nativescript-toasty).

## Capturas

| Listado con favoritos | Favoritos | Home: Leer ahora | Settings |
|---|---|---|---|
| <img src="capturas/lista.png" width="200" alt="Listado de libros con buscador y estrellas"> | <img src="capturas/favoritos.png" width="200" alt="Favoritos con el botón Leer ahora"> | <img src="capturas/home.png" width="200" alt="Pantalla principal con la lista Leer ahora"> | <img src="capturas/settings.png" width="200" alt="Nombre de usuario y botón de edición"> |

| Pantalla de inicio | Detalle | Cambio de estado | Validación |
|---|---|---|---|
| <img src="capturas/splash.png" width="200" alt="Pantalla de inicio con un libro y flechas de intercambio"> | <img src="capturas/detalle.png" width="200" alt="Detalle de un libro"> | <img src="capturas/estado.png" width="200" alt="Diálogo para elegir el estado"> | <img src="capturas/validador.png" width="200" alt="Aviso de longitud mínima"> |
