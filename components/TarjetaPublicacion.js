import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { FORMATOS } from '../data/formatos';

import { portadaDe } from '../storage/biblioteca';

export default function TarjetaPublicacion({ publicacion, onEliminar }) {
  const formato = FORMATOS.find((opcion) => opcion.valor === publicacion.format);

  const portada = portadaDe(publicacion);
  return (
    <View style={styles.tarjeta}>
      <View style={styles.lomo} />
      {portada && <Image accessibilityLabel={`Portada de ${publicacion.title}`} source={{ uri: portada }} style={styles.portada} resizeMode="cover" />}
      <View style={styles.contenido}>
        <Text style={styles.formato}>{formato.etiqueta}</Text>
        <Text style={styles.titulo}>{publicacion.title}</Text>
        <Text style={styles.autor}>{publicacion.author}</Text>
        <View style={styles.pie}>
          <Text style={styles.estado}>Pendiente de lectura</Text>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`Eliminar ${publicacion.title}`}
            onPress={() => onEliminar(publicacion)}
            style={({ pressed }) => [styles.eliminar, pressed && styles.presionado]}
          >
            <Text style={styles.textoEliminar}>Eliminar</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  tarjeta: {
    flexDirection: 'row', backgroundColor: '#FFFFFF', borderRadius: 14,
    borderWidth: 1, borderColor: '#E2E5DE', marginBottom: 12, overflow: 'hidden',
  },
  lomo: { width: 6, backgroundColor: '#91AA81' },
  portada: { width: 68, height: 94, borderRadius: 6, marginLeft: 12, marginTop: 16, backgroundColor: '#ECEEDE' },
  contenido: { flex: 1, padding: 16 },
  formato: { color: '#526A4B', fontSize: 12, fontWeight: '700', marginBottom: 7 },
  titulo: { color: '#203C32', fontSize: 18, fontWeight: '700' },
  autor: { color: '#606B65', fontSize: 15, marginTop: 5 },
  pie: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginTop: 10 },
  estado: { color: '#68705E', fontSize: 13, flexShrink: 1 },
  eliminar: { minHeight: 44, justifyContent: 'center', paddingHorizontal: 8 },
  textoEliminar: { color: '#A52B2B', fontSize: 14, fontWeight: '600' },
  presionado: { opacity: 0.6 },
});
