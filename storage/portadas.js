// En web, expo-camera devuelve una URI de datos con la propia imagen.
export async function guardarPortada(id, uri) {
  return uri || null;
}
export function uriPortada(uri) {
  return uri;
}
export function quitarPortada() {
  // La imagen se elimina junto con el registro en AsyncStorage.
}
