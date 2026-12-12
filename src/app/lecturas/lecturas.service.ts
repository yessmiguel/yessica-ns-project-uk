import { Injectable } from '@angular/core'

export interface Lectura {
  codigo: string
  titulo: string
}

// Sin providedIn: 'root', para que el alcance lo decida dónde se declare en providers
@Injectable()
export class LecturasService {
  private readonly lecturas: Lectura[] = [
    { codigo: 'M1L1', titulo: 'Configuración de NativeScript' },
    { codigo: 'M1L2', titulo: 'Templates personalizadas' },
    { codigo: 'M1L3', titulo: 'Introducción a TypeScript' },
    { codigo: 'M1L3', titulo: 'Introducción a componentes' },
    { codigo: 'M1L4', titulo: 'Proyectos code sharing' },
    { codigo: 'M1L4', titulo: 'Archivos por plataforma' },
    { codigo: 'M1L4', titulo: 'Módulos e inyección de dependencias' },
  ]

  obtenerLecturas(): Lectura[] {
    return this.lecturas
  }
}
