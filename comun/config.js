// Constantes y configuración por defecto. Módulo puro: lo usan Node y la extensión.

// fuente ∈ 'browser' | 'window' | 'monitor'
// microfono: mezcla tu voz con el audio de la pestaña o del sistema.
export const CONFIG_DEFECTO = Object.freeze({ fuente: 'browser', audio: true, microfono: true, calidad: 'normal', fps: 30 });

export const TIMESLICE_MS = 2000;
export const CUENTA_S = 3;
export const AVISO_MS = 6900000; // aviso a 1 h 55 min
export const MAX_MS = 7200000; // parada a las 2 h
export const VIGILANTE_MS = 5000;
export const REINTENTO_ANCHO = 1920;
