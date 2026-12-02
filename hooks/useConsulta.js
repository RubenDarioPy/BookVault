import { useEffect, useState } from 'react';

export default function useConsulta(consultar, parametro) {
  const [intento, setIntento] = useState(0);
  const [resultado, setResultado] = useState(null);
  useEffect(() => {
    const controlador = new AbortController();
    let activo = true;
    const limite = setTimeout(() => controlador.abort(), 15000);
    async function cargar() {
      try {
        const datos = await consultar(parametro, controlador.signal);
        if (activo) setResultado({ parametro, intento, datos });
      } catch {
        if (activo) setResultado({ parametro, intento, error: 'No se pudo consultar Open Library. Revisá tu conexión e intentá de nuevo.' });
      } finally {
        clearTimeout(limite);
      }
    }
    cargar();
    return () => {
      activo = false;
      clearTimeout(limite);
      controlador.abort();
    };
  }, [consultar, parametro, intento]);
  const vigente = resultado?.parametro === parametro && resultado?.intento === intento;
  return {
    cargando: !vigente, datos: vigente ? resultado.datos : null,
    error: vigente ? resultado.error : null, reintentar: () => setIntento(n => n + 1),
  };
}
