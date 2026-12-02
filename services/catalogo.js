import { OPEN_LIBRARY } from '../constants/catalogo';

async function consultar(ruta, signal) {
  const respuesta = await fetch(OPEN_LIBRARY + ruta, { signal });
  if (!respuesta.ok) throw new Error('Respuesta HTTP ' + respuesta.status);
  return respuesta.json();
}

export async function buscarObras(texto, signal) {
  const datos = await consultar('/search.json?q=' + encodeURIComponent(texto) +
    '&lang=es&limit=20&fields=key,title,author_name,first_publish_year', signal);
  if (!Array.isArray(datos.docs)) throw new Error('Resultados ilegibles');
  return datos.docs.filter(obra => /^\/works\/OL\d+W$/.test(obra.key) && obra.title)
    .map(obra => ({
      id: obra.key.split('/').pop(),
      titulo: obra.title,
      autor: obra.author_name?.join(', ') || 'Autor desconocido',
      anio: obra.first_publish_year,
    }));
}

export async function obtenerObra(id, signal) {
  const obra = await consultar('/works/' + encodeURIComponent(id) + '.json', signal);
  if (!obra.title) throw new Error('Ficha ilegible');
  return {
    titulo: obra.title,
    descripcion: typeof obra.description === 'string' ? obra.description : obra.description?.value,
    temas: obra.subjects?.slice(0, 6).join(', '),
  };
}
