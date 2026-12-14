import { ChangeDetectorRef, Component } from '@angular/core'
import { takeUntilDestroyed } from '@angular/core/rxjs-interop'
import { RouterExtensions } from '@nativescript/angular'
import {
  Application,
  Color,
  CoreTypes,
  Dialogs,
  EventData,
  GestureEventData,
  ItemEventData,
  View,
} from '@nativescript/core'
import { Store } from '@ngrx/store'
import { RadSideDrawer } from 'nativescript-ui-sidedrawer'
import { Observable, Subscription } from 'rxjs'

import { avisar, avisarSinConexion } from '../avisos'
import { AppState, seleccionarFavoritos } from '../estado/estado'
import { agregarFavorito, quitarFavorito } from '../estado/favoritos.actions'

import { EstadoLibro, Libro, LibroEnLista } from './libro.model'
import { LibrosService } from './libros.service'

@Component({
  standalone: false,
  selector: 'Libros',
  templateUrl: './libros.component.html',
  styleUrls: ['./libros.component.css'],
})
export class LibrosComponent {
  resultados: LibroEnLista[] = []
  private libros: Libro[] = []
  private favoritos = new Set<number>()
  cargando = false
  sinConexion = false
  private texto = ''
  private consulta?: Subscription

  constructor(
    private librosService: LibrosService,
    private routerExtensions: RouterExtensions,
    private changeDetector: ChangeDetectorRef,
    private store: Store<AppState>,
  ) {
    store
      .select(seleccionarFavoritos)
      .pipe(takeUntilDestroyed())
      .subscribe((favoritos) => {
        this.favoritos = new Set(favoritos.map(({ id }) => id))
        this.marcarFavoritos()
        changeDetector.markForCheck()
      })
  }

  onBuscar(texto: string): void {
    this.texto = texto
    this.actualizar()
  }

  /** Al entrar, al buscar y al volver de otra pantalla. */
  actualizar(alTerminar?: () => void): void {
    this.consulta?.unsubscribe() // una respuesta atrasada no pisa a la nueva
    this.cargando = true
    this.consulta = this.librosService.buscar(this.texto).subscribe({
      next: (libros) => {
        this.libros = libros
        this.marcarFavoritos()
        this.sinConexion = false
        this.terminar(alTerminar)
      },
      error: (error) => {
        this.libros = []
        this.marcarFavoritos()
        this.sinConexion = true
        avisarSinConexion(error)
        this.terminar(alTerminar)
      },
    })
  }

  // Array nuevo, para que el ListView repinte las estrellas
  private marcarFavoritos(): void {
    this.resultados = this.libros.map((libro) => ({
      ...libro,
      favorito: this.favoritos.has(libro.id),
    }))
  }

  onFavoritoTap(libro: LibroEnLista): void {
    const { id, titulo, autor, portada } = libro
    this.store.dispatch(
      libro.favorito ? quitarFavorito({ id }) : agregarFavorito({ favorito: { id, titulo, autor, portada } }),
    )
    avisar(libro.favorito ? 'Quitado de favoritos' : 'Guardado en favoritos')
  }

  // La respuesta HTTP no es un evento de la vista: con OnPush hay que avisar
  private terminar(alTerminar?: () => void): void {
    this.cargando = false
    alTerminar?.()
    this.changeDetector.markForCheck()
  }

  onRefrescar(args: EventData): void {
    const pullToRefresh = <any>args.object
    const parar = () => (pullToRefresh.refreshing = false)
    this.librosService.publicarNovedad().subscribe({
      next: () => this.actualizar(parar),
      error: (error) => {
        parar()
        avisarSinConexion(error)
      },
    })
  }

  async onEstadoTap(libro: Libro): Promise<void> {
    const estados: EstadoLibro[] = ['Disponible', 'Reservado', 'Prestado']
    const opcion = (await Dialogs.action({
      title: libro.titulo,
      cancelButtonText: 'Cancelar',
      actions: estados,
    })) as EstadoLibro
    if (!estados.includes(opcion) || opcion === libro.estado) {
      return
    }

    this.guardar(this.librosService.actualizar(libro.id, { estado: opcion }), () =>
      avisar(`Estado actualizado: ${opcion}`),
    )
  }

  onOpcionesTap(): void {
    avisar('Mantén pulsado para borrar o archivar')
  }

  async onOpcionesLongPress(args: GestureEventData, libro: Libro): Promise<void> {
    await this.destellar(args.object as View)

    const opcion = await Dialogs.action({
      title: libro.titulo,
      cancelButtonText: 'Cancelar',
      actions: ['borrar', 'archivar'],
    })
    if (opcion === 'borrar') {
      this.quitar(libro, this.librosService.borrar(libro.id), 'Se eliminó el libro', () =>
        this.store.dispatch(quitarFavorito({ id: libro.id })),
      )
    } else if (opcion === 'archivar') {
      this.quitar(libro, this.librosService.archivar(libro.id), 'Se archivó el libro')
    }
  }

  private quitar(
    libro: Libro,
    peticion: Observable<Libro>,
    mensaje: string,
    despues?: () => void,
  ): void {
    this.guardar(peticion, () => {
      despues?.()
      Dialogs.alert({ title: libro.titulo, message: mensaje, okButtonText: 'Aceptar' })
    })
  }

  /** Envía un cambio y, si el servidor lo acepta, recarga la lista. */
  private guardar(peticion: Observable<Libro>, alGuardar: () => void): void {
    peticion.subscribe({
      next: () => {
        this.actualizar()
        alGuardar()
      },
      error: avisarSinConexion,
    })
  }

  /** Cambia el color del icono, con retardo, y lo devuelve al original. */
  private async destellar(icono: View): Promise<void> {
    await icono.animate({
      backgroundColor: new Color('#ffb300'),
      delay: 200,
      duration: 300,
      curve: CoreTypes.AnimationCurve.easeInOut,
    })
    await icono.animate({ backgroundColor: new Color('transparent'), duration: 300 })
  }

  onDrawerButtonTap(): void {
    const sideDrawer = <RadSideDrawer>Application.getRootView()
    sideDrawer.showDrawer()
  }

  onLibroTap(args: ItemEventData): void {
    this.routerExtensions.navigate(['/libros/detalle', this.resultados[args.index].id])
  }
}
