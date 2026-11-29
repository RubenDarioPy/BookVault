import { useState } from 'react';
import { FlatList, KeyboardAvoidingView, Modal, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import FormularioPublicacion from '../components/FormularioPublicacion';
import TarjetaPublicacion from '../components/TarjetaPublicacion';

export default function BibliotecaScreen({ navigation }) {
  const [publicaciones, setPublicaciones] = useState([]);
  const [siguienteId, setSiguienteId] = useState(1);
  const [publicacionAEliminar, setPublicacionAEliminar] = useState(null);
  const [mensaje, setMensaje] = useState('');

  function agregarPublicacion(datos) {
    const nuevaPublicacion = {
      id: String(siguienteId),
      ...datos,
      status: 'pending',
    };
    setPublicaciones((actuales) => [nuevaPublicacion, ...actuales]);
    setSiguienteId((actual) => actual + 1);
    setMensaje(`Se añadió «${datos.title}» a esta sesión.`);
  }

  function confirmarEliminacion() {
    setPublicaciones((actuales) => actuales.filter(
      (publicacion) => publicacion.id !== publicacionAEliminar.id,
    ));
    setMensaje(`Se eliminó «${publicacionAEliminar.title}» de esta sesión.`);
    setPublicacionAEliminar(null);
  }

  function cancelarEliminacion() {
    setPublicacionAEliminar(null);
  }

  return (
    <KeyboardAvoidingView
      style={styles.pantalla}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <FlatList
        style={styles.lista}
        contentContainerStyle={styles.contenido}
        keyboardShouldPersistTaps="handled"
        data={publicaciones}
        keyExtractor={(publicacion) => publicacion.id}
        ListHeaderComponent={
          <View>
            <View style={styles.marca}>
              <Text style={styles.logo}>BV</Text>
              <View style={styles.nombre}>
                <Text style={styles.tituloMarca}>BookVault</Text>
                <Text style={styles.subtituloMarca}>Tu universo de lecturas</Text>
              </View>
            </View>
            <View style={styles.presentacion}>
              <Text style={styles.sobretitulo}>MI BIBLIOTECA PERSONAL</Text>
              <Text style={styles.titulo}>Cada historia,{ '\n' }en su lugar.</Text>
              <Text style={styles.descripcion}>
                Reuní tus libros, mangas, cómics y novelas gráficas en un solo lugar.
              </Text>
            </View>
            <Pressable accessibilityRole="button" onPress={() => navigation.navigate('Catalogo')} style={styles.aviso}>
              <Text style={styles.textoAviso}>Explorar libros en Open Library →</Text>
            </Pressable>
            <View style={styles.aviso}>
              <Text style={styles.textoAviso}>
                Versión inicial: los registros duran esta sesión. Se perderán al cerrar o recargar la app.
              </Text>
            </View>
            <FormularioPublicacion onAgregar={agregarPublicacion} />
            <View style={styles.encabezadoLista}>
              <Text style={styles.tituloLista}>Mis publicaciones</Text>
              <Text style={styles.contador}>{publicaciones.length}</Text>
            </View>
            {mensaje !== '' && (
              <Text accessibilityLiveRegion="polite" style={styles.mensaje}>{mensaje}</Text>
            )}
          </View>
        }
        ListEmptyComponent={
          <View style={styles.vacio}>
            <Text style={styles.tituloVacio}>Tu próxima historia empieza acá</Text>
            <Text style={styles.textoVacio}>
              Añadí tu primera publicación con el formulario de arriba.
            </Text>
          </View>
        }
        renderItem={({ item }) => (
          <TarjetaPublicacion publicacion={item} onEliminar={setPublicacionAEliminar} />
        )}
        ListFooterComponent={<Text style={styles.pie}>BookVault · Primer avance</Text>}
      />

      <Modal
        visible={publicacionAEliminar !== null}
        transparent
        animationType="fade"
        onRequestClose={cancelarEliminacion}
      >
        <View style={styles.fondoModal}>
          <View style={styles.modal}>
            <Text style={styles.tituloLista}>¿Eliminar publicación?</Text>
            <Text style={styles.textoModal}>
              Se quitará «{publicacionAEliminar?.title}» de tu biblioteca de esta sesión.
            </Text>
            <View style={styles.accionesModal}>
              <Pressable accessibilityRole="button" onPress={cancelarEliminacion} style={styles.botonModal}>
                <Text style={styles.textoCancelar}>Cancelar</Text>
              </Pressable>
              <Pressable accessibilityRole="button" onPress={confirmarEliminacion} style={[styles.botonModal, styles.botonEliminar]}>
                <Text style={styles.textoEliminar}>Sí, eliminar</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  pantalla: { flex: 1 },
  lista: { flex: 1 },
  contenido: { width: '100%', maxWidth: 640, alignSelf: 'center', padding: 20, paddingBottom: 28 },
  marca: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 28 },
  logo: { backgroundColor: '#285B45', color: '#FFFFFF', fontSize: 19, fontWeight: '800', padding: 12, borderRadius: 13, overflow: 'hidden' },
  nombre: { flex: 1 },
  tituloMarca: { color: '#203C32', fontSize: 23, fontWeight: '800' },
  subtituloMarca: { color: '#687167', fontSize: 13, marginTop: 2 },
  presentacion: { marginBottom: 20 },
  sobretitulo: { color: '#526A4B', fontSize: 11, fontWeight: '700', letterSpacing: 1.5, marginBottom: 10 },
  titulo: { color: '#203C32', fontSize: 34, fontWeight: '800', lineHeight: 39, marginBottom: 12 },
  descripcion: { color: '#606B65', fontSize: 16, lineHeight: 24 },
  aviso: { backgroundColor: '#ECEEDE', padding: 13, borderRadius: 10, marginBottom: 20 },
  textoAviso: { color: '#535D3C', fontSize: 13, lineHeight: 19 },
  encabezadoLista: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12, marginBottom: 14 },
  tituloLista: { color: '#203C32', fontSize: 21, fontWeight: '700', flexShrink: 1 },
  contador: { color: '#285B45', backgroundColor: '#E3EBDD', borderRadius: 10, paddingVertical: 5, paddingHorizontal: 12, fontWeight: '700' },
  mensaje: { color: '#285B45', fontSize: 14, lineHeight: 21, marginBottom: 14 },
  vacio: { padding: 24, borderWidth: 1, borderStyle: 'dashed', borderColor: '#BCC9B7', borderRadius: 14 },
  tituloVacio: { color: '#3A513F', fontSize: 17, fontWeight: '600', textAlign: 'center' },
  textoVacio: { color: '#687167', fontSize: 14, lineHeight: 21, marginTop: 8, textAlign: 'center' },
  pie: { color: '#737A70', fontSize: 12, textAlign: 'center', marginTop: 26 },
  fondoModal: { flex: 1, backgroundColor: 'rgba(20, 35, 27, 0.5)', justifyContent: 'center', alignItems: 'center', padding: 20 },
  modal: { width: '100%', maxWidth: 420, backgroundColor: '#FFFFFF', borderRadius: 18, padding: 24 },
  textoModal: { color: '#606B65', fontSize: 16, lineHeight: 24, marginTop: 12 },
  accionesModal: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, justifyContent: 'flex-end', marginTop: 24 },
  botonModal: { minHeight: 48, padding: 13, borderRadius: 10, justifyContent: 'center', borderWidth: 1, borderColor: '#CDD5CB' },
  botonEliminar: { backgroundColor: '#A52B2B', borderColor: '#A52B2B' },
  textoCancelar: { color: '#203C32', fontSize: 15, fontWeight: '600' },
  textoEliminar: { color: '#FFFFFF', fontSize: 15, fontWeight: '600' },
});
