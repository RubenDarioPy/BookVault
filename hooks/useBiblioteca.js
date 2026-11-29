import { useEffect, useRef, useState } from 'react';
import { leerBiblioteca } from '../storage/biblioteca';

export default function useBiblioteca() {
  const [publicaciones, setPublicaciones] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [errorCarga, setErrorCarga] = useState('');
  const [intento, setIntento] = useState(0);
  const ocupado = useRef(false);

  useEffect(() => {
    let activo = true;
    async function cargar() {
      setCargando(true);
      try {
        const obras = await leerBiblioteca();
        if (activo) { setPublicaciones(obras); setErrorCarga(''); }
      } catch {
        if (activo) setErrorCarga('No se pudo leer tu biblioteca. Tus datos se conservan.');
      } finally {
        if (activo) setCargando(false);
      }
    }
    cargar();
    return () => { activo = false; };
  }, [intento]);

  async function guardar(operacion, datos) {
    if (ocupado.current) return false;
    ocupado.current = true;
    try {
      setPublicaciones(await operacion(publicaciones, datos));
      return true;
    } finally {
      ocupado.current = false;
    }
  }

  return { publicaciones, cargando, errorCarga, guardar, reintentar: () => setIntento(n => n + 1) };
}
