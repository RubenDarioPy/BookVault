import { useRef, useState } from 'react';
import { Image, Linking, Modal, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FORMATOS } from '../data/formatos';

export default function FormularioPublicacion({ onAgregar }) {
  // Un estado por campo, siguiendo el formulario de la Clase 3.
  const [titulo, setTitulo] = useState('');
  const [autor, setAutor] = useState('');
  const [formato, setFormato] = useState('book');
  const [error, setError] = useState('');
  const [permiso, solicitarPermiso] = useCameraPermissions();
  const [mostrarCamara, setMostrarCamara] = useState(false);
  const [portadaUri, setPortadaUri] = useState(null);
  const [camaraLista, setCamaraLista] = useState(false);
  const [capturando, setCapturando] = useState(false);
  const [errorCamara, setErrorCamara] = useState('');
  const camaraRef = useRef(null);

  async function abrirCamara() {
    setErrorCamara('');
    try {
      const respuesta = permiso?.granted ? permiso : await solicitarPermiso();
      if (!respuesta.granted) {
        setErrorCamara(respuesta.canAskAgain
          ? 'Se necesita permiso de cámara para fotografiar la portada.'
          : 'El permiso de cámara está desactivado. Podés habilitarlo en los ajustes del dispositivo.');
        return;
      }
      setCamaraLista(false);
      setMostrarCamara(true);
    } catch {
      setErrorCamara('No se pudo acceder a la cámara. Podés continuar sin portada.');
    }
  }

  function cerrarCamara() {
    setMostrarCamara(false);
    setCamaraLista(false);
  }

  async function capturarPortada() {
    if (!camaraRef.current || !camaraLista || capturando) return;
    setErrorCamara('');
    setCapturando(true);
    try {
      const foto = await camaraRef.current.takePictureAsync({ quality: 0.5 });
      if (!foto?.uri) throw new Error('Captura sin imagen');
      setPortadaUri(foto.uri);
      cerrarCamara();
    } catch {
      setErrorCamara('No se pudo tomar la foto. Intentá nuevamente.');
    } finally {
      setCapturando(false);
    }
  }

  async function manejarAgregar() {
    if (!titulo.trim() || !autor.trim()) {
      setError('Completá el título y el autor para añadir la publicación.');
      return;
    }

    try {
      const guardado = await onAgregar({ title: titulo.trim(), author: autor.trim(), format: formato, coverUri: portadaUri });
      if (!guardado) return;
    } catch {
      setError('No se pudo guardar. Revisá el espacio disponible e intentá nuevamente.');
      return;
    }
    setTitulo('');
    setAutor('');
    setFormato('book');
    setPortadaUri(null);
    setErrorCamara('');
    setError('');
  }

  return (
    <View style={styles.formulario}>
      <Text style={styles.titulo}>Añadir publicación</Text>
      <Text style={styles.ayuda}>Título, autor y formato son obligatorios. La portada es opcional.</Text>

      <Text style={styles.etiqueta}>Título</Text>
      <TextInput
        accessibilityLabel="Título de la publicación"
        style={styles.entrada}
        placeholder="Ej.: El principito"
        placeholderTextColor="#737A76"
        value={titulo}
        onChangeText={setTitulo}
        autoCapitalize="sentences"
      />

      <Text style={styles.etiqueta}>Autor</Text>
      <TextInput
        accessibilityLabel="Autor de la publicación"
        style={styles.entrada}
        placeholder="Ej.: Antoine de Saint-Exupéry"
        placeholderTextColor="#737A76"
        value={autor}
        onChangeText={setAutor}
        autoCapitalize="words"
        onSubmitEditing={manejarAgregar}
      />

      <Text style={styles.etiqueta}>Formato</Text>
      <View style={styles.formatos}>
        {FORMATOS.map((opcion) => (
          <Pressable
            key={opcion.valor}
            accessibilityRole="radio"
            accessibilityState={{ selected: formato === opcion.valor }}
            onPress={() => setFormato(opcion.valor)}
            style={[
              styles.formato,
              formato === opcion.valor && styles.formatoActivo,
            ]}
          >
            <Text style={[
              styles.textoFormato,
              formato === opcion.valor && styles.textoFormatoActivo,
            ]}>
              {opcion.etiqueta}
            </Text>
          </Pressable>
        ))}
      </View>

      <Text style={styles.etiqueta}>Portada (opcional)</Text>
      <Pressable accessibilityRole="button" onPress={abrirCamara} style={styles.botonPortada}>
        <Text style={styles.textoPortada}>{portadaUri ? 'Volver a fotografiar portada' : 'Fotografiar portada'}</Text>
      </Pressable>
      {portadaUri && (
        <View>
          <Image accessibilityLabel="Vista previa de la portada" source={{ uri: portadaUri }} style={styles.vistaPrevia} resizeMode="cover" />
          <Pressable accessibilityRole="button" onPress={() => setPortadaUri(null)} style={styles.quitarPortada}>
            <Text style={styles.textoPortada}>Quitar portada</Text>
          </Pressable>
        </View>
      )}
      {errorCamara !== '' && !mostrarCamara && <Text accessibilityRole="alert" style={styles.error}>{errorCamara}</Text>}
      {errorCamara !== '' && permiso && !permiso.granted && !permiso.canAskAgain && (
        <Pressable accessibilityRole="button" onPress={() => Linking.openSettings()} style={styles.quitarPortada}>
          <Text style={styles.textoPortada}>Abrir ajustes</Text>
        </Pressable>
      )}

      <Modal visible={mostrarCamara} animationType="slide" onRequestClose={cerrarCamara}>
        <SafeAreaView style={styles.pantallaCamara}>
          {mostrarCamara && (
            <CameraView ref={camaraRef} style={styles.camara} facing="back"
              onCameraReady={() => setCamaraLista(true)}
              onMountError={() => { cerrarCamara(); setErrorCamara('No se pudo iniciar la cámara. Podés continuar sin portada.'); }} />
          )}
          <View style={styles.controlesCamara}>
            {errorCamara !== '' && <Text accessibilityRole="alert" style={styles.errorCamara}>{errorCamara}</Text>}
            <Pressable accessibilityRole="button" accessibilityState={{ disabled: !camaraLista || capturando }}
              disabled={!camaraLista || capturando} onPress={capturarPortada}
              style={[styles.botonCamara, (!camaraLista || capturando) && styles.presionado]}>
              <Text style={styles.textoBoton}>{capturando ? 'Capturando...' : 'Tomar foto'}</Text>
            </Pressable>
            <Pressable accessibilityRole="button" disabled={capturando} onPress={cerrarCamara} style={styles.cancelarCamara}>
              <Text style={styles.textoBoton}>Cancelar</Text>
            </Pressable>
          </View>
        </SafeAreaView>
      </Modal>

      {error !== '' && (
        <Text accessibilityRole="alert" style={styles.error}>{error}</Text>
      )}

      <Pressable
        accessibilityRole="button"
        onPress={manejarAgregar}
        style={({ pressed }) => [styles.boton, pressed && styles.presionado]}
      >
        <Text style={styles.textoBoton}>+ Añadir a mi biblioteca</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  formulario: {
    backgroundColor: '#FFFFFF', borderRadius: 20, padding: 20,
    borderWidth: 1, borderColor: '#E2E5DE', marginBottom: 28,
  },
  titulo: { color: '#203C32', fontSize: 21, fontWeight: '700' },
  ayuda: { color: '#606B65', fontSize: 14, marginTop: 5, marginBottom: 8 },
  etiqueta: { color: '#283D33', fontSize: 14, fontWeight: '600', marginTop: 16, marginBottom: 8 },
  entrada: {
    color: '#203C32', backgroundColor: '#FAFBF8', borderColor: '#CDD5CB',
    borderWidth: 1, borderRadius: 10, paddingHorizontal: 12, paddingVertical: 13,
    fontSize: 16, minHeight: 48,
  },
  formatos: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  formato: {
    minHeight: 44, justifyContent: 'center', borderRadius: 10,
    paddingHorizontal: 13, paddingVertical: 10, borderWidth: 1, borderColor: '#CDD5CB',
  },
  formatoActivo: { borderColor: '#285B45', backgroundColor: '#E8F0E7' },
  textoFormato: { color: '#526158', fontSize: 14 },
  textoFormatoActivo: { color: '#234E3B', fontWeight: '700' },
  error: { color: '#A52B2B', marginTop: 16, fontSize: 14, lineHeight: 21 },
  boton: {
    backgroundColor: '#285B45', borderRadius: 12, padding: 15,
    alignItems: 'center', marginTop: 20, minHeight: 50,
  },
  presionado: { opacity: 0.75 },
  textoBoton: { color: '#FFFFFF', fontSize: 16, fontWeight: '700', textAlign: 'center' },
  botonPortada: { borderWidth: 1, borderColor: '#285B45', borderRadius: 10, minHeight: 48, justifyContent: 'center', alignItems: 'center', padding: 10 },
  textoPortada: { color: '#285B45', fontSize: 14, fontWeight: '700', textAlign: 'center' },
  vistaPrevia: { width: 120, height: 160, borderRadius: 10, marginTop: 12, backgroundColor: '#ECEEDE' },
  quitarPortada: { alignSelf: 'flex-start', paddingVertical: 12 },
  pantallaCamara: { flex: 1, backgroundColor: '#17251E' },
  camara: { flex: 1 },
  controlesCamara: { padding: 18, gap: 10 },
  botonCamara: { backgroundColor: '#285B45', borderRadius: 12, padding: 15, minHeight: 50 },
  cancelarCamara: { borderWidth: 1, borderColor: '#FFFFFF', borderRadius: 12, padding: 15, minHeight: 50 },
  errorCamara: { color: '#FFFFFF', fontSize: 14, textAlign: 'center' },
});
