# practica-nativescript-ng

Proyecto del módulo 1 del curso de NativeScript con Angular.

## Plantilla

[`@nativescript/template-drawer-navigation-ng`](https://www.npmjs.com/package/@nativescript/template-drawer-navigation-ng), publicada en npm. La URL que indica el curso (`github.com/NativeScript/template-drawer-navigation-ng`) no existe; el código de la plantilla está en [nativescript-app-templates](https://github.com/NativeScript/nativescript-app-templates).

Usa Angular 22 y NativeScript 9, con `NgModule` y módulos de *features* cargados con *lazy loading*.

## Cómo ejecutar

Requisitos: Node, JDK 17, Android SDK (con `ANDROID_HOME` definido), un emulador o teléfono Android (7 o superior) y la CLI de NativeScript.

```sh
npm install -g nativescript
npm install
ns run android
```

## Dónde está cada requisito

El módulo nuevo es `lecturas`, accesible desde la opción **Lecturas** del *side drawer*.

| # | Requisito | Dónde |
|---|---|---|
| R1 | Proyecto basado en la plantilla, con ruteo por *features* | [`app-routing.module.ts`](src/app/app-routing.module.ts) |
| R2 | Dos componentes nuevos | [`lecturas.component.ts`](src/app/lecturas/lecturas.component.ts), [`acerca.component.ts`](src/app/lecturas/acerca.component.ts) |
| R3 | Módulo de *feature* nuevo | [`lecturas.module.ts`](src/app/lecturas/lecturas.module.ts) |
| R4 | Submódulo de ruteo | [`lecturas-routing.module.ts`](src/app/lecturas/lecturas-routing.module.ts) |
| R5 | Integración en el *side drawer* | [`app.component.html`](src/app/app.component.html) |
| R6 | *Service* nuevo inyectado a nivel global | [`lecturas.service.ts`](src/app/lecturas/lecturas.service.ts), registrado en [`app.module.ts`](src/app/app.module.ts) |
| R7 | Vista con `ngFor` | [`lecturas.component.html`](src/app/lecturas/lecturas.component.html) |
| R8 | Estilos distintos para Android e iOS | [`lecturas.component.android.css`](src/app/lecturas/lecturas.component.android.css) (verde), [`lecturas.component.ios.css`](src/app/lecturas/lecturas.component.ios.css) (rojo) |
| R9 | Icono personalizado en `App_Resources` | Libro abierto sobre verde: [`ic_launcher_foreground.xml`](App_Resources/Android/src/main/res/drawable/ic_launcher_foreground.xml) y los `ic_launcher.png` de cada carpeta `mipmap-*` |
| R10 | Valor asignado solo en Android | [`acerca.component.ts`](src/app/lecturas/acerca.component.ts), visible en la pantalla **Acerca de** |

El historial de commits muestra el servicio registrado primero en el componente, después en el módulo del *feature* y por último en `AppModule`.

## Capturas

Tomadas en un teléfono Android.

| Menú | Lecturas | Acerca de |
|---|---|---|
| <img src="capturas/menu.png" width="240" alt="Side drawer con la opción Lecturas"> | <img src="capturas/lecturas.png" width="240" alt="Lista de lecturas con los estilos de Android"> | <img src="capturas/acerca-de.png" width="240" alt="Pantalla Acerca de con el texto asignado solo en Android"> |
