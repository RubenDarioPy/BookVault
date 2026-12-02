import AsyncStorage from '@react-native-async-storage/async-storage';
import { FORMATOS } from '../data/formatos';
import { guardarPortada, quitarPortada, uriPortada } from './portadas';

const CLAVE = 'bookvault:biblioteca:v1';

export async function leerBiblioteca() {
  const json = await AsyncStorage.getItem(CLAVE);
  if (json === null) return [];
  const obras = JSON.parse(json);
  if (!Array.isArray(obras) || !obras.every(obra =>
    obra && typeof obra.id === 'string' && typeof obra.title === 'string' &&
    typeof obra.author === 'string' && FORMATOS.some(f => f.valor === obra.format) &&
    (obra.portada == null || typeof obra.portada === 'string')
  )) throw new Error('Biblioteca ilegible');
  return obras;
}

export function portadaDe(obra) {
  return uriPortada(obra.portada);
}

export async function agregarObra(obras, datos) {
  const id = Date.now().toString(36) + '-' + Math.random().toString(36).slice(2);
  const { coverUri, ...campos } = datos;
  const portada = await guardarPortada(id, coverUri);
  const actualizadas = [{ ...campos, id, status: 'pending', portada }, ...obras];
  try {
    await AsyncStorage.setItem(CLAVE, JSON.stringify(actualizadas));
  } catch (error) {
    quitarPortada(portada);
    throw error;
  }
  return actualizadas;
}

export async function eliminarObra(obras, obra) {
  const actualizadas = obras.filter(item => item.id !== obra.id);
  await AsyncStorage.setItem(CLAVE, JSON.stringify(actualizadas));
  // La baja ya es definitiva aunque el sistema no permita limpiar la foto.
  try { quitarPortada(obra.portada); } catch {}
  return actualizadas;
}
