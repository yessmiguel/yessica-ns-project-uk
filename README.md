# Aplicación de trueque de libros con NS y Angular (Yessica Miguel)

App para intercambiar libros entre lectores, hecha con NativeScript y Angular. Proyecto del módulo 2 del curso; la entrega del módulo 1 sigue en la rama `main`.

Se puede buscar un libro, ver su detalle, editar el título y la reseña, cambiar su estado (disponible, reservado o prestado), archivarlo o borrarlo, y refrescar la lista para ver libros nuevos. Los datos viven en memoria: al cerrar la app vuelven a ser los iniciales.

## Cómo ejecutar

Requisitos: Node, JDK 17, Android SDK (con `ANDROID_HOME` definido), un emulador o teléfono Android (7 o superior) y la CLI de NativeScript.

```sh
npm install -g nativescript
npm install
ns run android
```

Probada en un teléfono con Android 13. No se ha probado en iOS.

## Cómo recorrerla

Todo está en **menú lateral → Libros**.

| Para | Hacer |
|---|---|
| Buscar | Escribir un título o autor y pulsar **Buscar** (no distingue mayúsculas ni tildes) |
| Refrescar | Deslizar la lista hacia abajo: aparece un libro nuevo |
| Ver el detalle | Tocar un libro. Al tocar la portada, gira |
| Editar | En el detalle, **Editar**. El título pide al menos 3 caracteres y la reseña, 10 |
| Cambiar el estado | Tocar el icono de **etiqueta** |
| Borrar o archivar | **Mantener pulsado** el icono de la caja |

## Dónde está cada requisito

| # | Requisito | Dónde |
|---|---|---|
| #1 | Página de búsqueda con `ListView` y plantilla con `FlexboxLayout` | [`libros.component.html`](src/app/libros/libros.component.html) |
| #2 | Navegación a detalle con `RouterExtensions.navigate` | [`libros.component.ts`](src/app/libros/libros.component.ts) (`onLibroTap`), [`libro-detalle.component.ts`](src/app/libros/libro-detalle.component.ts) |
| #3 | *Pull to refresh* que agrega elementos desde un servicio | [`libros.component.ts`](src/app/libros/libros.component.ts) (`onRefrescar`), [`libros.service.ts`](src/app/libros/libros.service.ts) (`agregarAleatorio`) |
| #4 | Diálogo `action` que modifica un atributo del objeto | [`libros.component.ts`](src/app/libros/libros.component.ts) (`onEstadoTap`): cambia el estado |
| #5 | *Toast* | [`libros.component.ts`](src/app/libros/libros.component.ts): `LibrosComponent.onEstadoTap`, al cambiar el estado |
| #6 | *Two way binding* `[()]` | [`buscador.component.html`](src/app/libros/buscador.component.html), [`libro-editar.component.html`](src/app/libros/libro-editar.component.html) |
| #7 | Validador personalizado con una directiva | [`minlen.directive.ts`](src/app/libros/minlen.directive.ts) |
| #8 | Detección de gestos (*long press* en el icono de la caja) | [`libros.component.ts`](src/app/libros/libros.component.ts): `LibrosComponent.onOpcionesLongPress`, enlazado con `(longPress)` en [`libros.component.html`](src/app/libros/libros.component.html) |
| #9 | Animación | Color con retardo en el icono de la caja: [`libros.component.ts`](src/app/libros/libros.component.ts), `LibrosComponent.destellar`. Giro de la portada: [`libro-detalle.component.ts`](src/app/libros/libro-detalle.component.ts), `LibroDetalleComponent.onPortadaTap` |
| #10 | *Splash screen* personalizado para Android | [`splash_screen.xml`](App_Resources/Android/src/main/res/drawable-nodpi/splash_screen.xml) y, para Android 12 o superior, [`values-v31/styles.xml`](App_Resources/Android/src/main/res/values-v31/styles.xml) |

## Otras prácticas del módulo

- **Imágenes de tres orígenes:** `res://` (App_Resources), `~/` (carpeta de la app) y URL pública (María y Drácula usan fotos al azar de picsum.photos, así que necesitan internet).
- **Componente hijo que avisa al padre:** el [buscador](src/app/libros/buscador.component.ts) emite `buscar` con `@Output`.
- **`ViewChild`:** la portada del detalle.
- **`GridLayout`:** la pantalla de detalle.
- **`alert`:** tras borrar o archivar.
- **Icono propio:** un libro con flechas de intercambio.

*Plugins:* [`@nativescript-community/ui-pulltorefresh`](https://www.npmjs.com/package/@nativescript-community/ui-pulltorefresh) y [`@triniwiz/nativescript-toasty`](https://www.npmjs.com/package/@triniwiz/nativescript-toasty).

## Capturas

| Pantalla de inicio | Listado | Cambio de estado |
|---|---|---|
| <img src="capturas/splash.png" width="240" alt="Pantalla de inicio verde con un libro y flechas de intercambio"> | <img src="capturas/lista.png" width="240" alt="Listado de libros con buscador"> | <img src="capturas/estado.png" width="240" alt="Diálogo para elegir el estado del libro"> |

| Detalle | Validación |
|---|---|
| <img src="capturas/detalle.png" width="240" alt="Detalle de un libro"> | <img src="capturas/validador.png" width="240" alt="Formulario con el aviso de longitud mínima"> |
