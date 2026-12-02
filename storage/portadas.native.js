import { Directory, File, Paths } from 'expo-file-system';

const carpeta = new Directory(Paths.document, 'portadas');
function archivo(id) {
  if (!/^[a-z0-9-]+$/i.test(id)) throw new Error('Identificador inválido');
  return new File(carpeta, id + '.jpg');
}

export async function guardarPortada(id, uri) {
  if (!uri) return null;
  carpeta.create({ idempotent: true });
  await new File(uri).copy(archivo(id));
  return id;
}

export function uriPortada(id) {
  return id ? archivo(id).uri : null;
}

export function quitarPortada(id) {
  if (id && archivo(id).exists) archivo(id).delete();
}
