import { useRef, useState } from 'react';
import { Image, Linking, Modal, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function PortadaCamara({ portadaUri, setPortadaUri }) {
  const [permiso, solicitarPermiso] = useCameraPermissions();
  const [mostrarCamara, setMostrarCamara] = useState(false);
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

  return (
    <>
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
      {Platform.OS !== 'web' && errorCamara !== '' && permiso && !permiso.granted && !permiso.canAskAgain && (
        <Pressable accessibilityRole="button" onPress={() => Linking.openSettings()} style={styles.quitarPortada}>
          <Text style={styles.textoPortada}>Abrir ajustes</Text>
        </Pressable>
      )}

      <Modal visible={mostrarCamara} animationType="slide" onRequestClose={() => { if (!capturando) cerrarCamara(); }}>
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

    </>
  );
}

const styles = StyleSheet.create({
  etiqueta: { color: '#283D33', fontSize: 14, fontWeight: '600', marginTop: 16, marginBottom: 8 },
  error: { color: '#A52B2B', marginTop: 16, fontSize: 14, lineHeight: 21 },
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
