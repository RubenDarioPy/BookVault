import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import PortadaCamara from './PortadaCamara';
import { FORMATOS } from '../data/formatos';

export default function FormularioPublicacion({ onAgregar }) {
  // Un estado por campo, siguiendo el formulario de la Clase 3.
  const [titulo, setTitulo] = useState('');
  const [autor, setAutor] = useState('');
  const [formato, setFormato] = useState('book');
  const [error, setError] = useState('');
  const [portadaUri, setPortadaUri] = useState(null);
  const [captura, setCaptura] = useState(0);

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
    setCaptura(n => n + 1);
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

      <PortadaCamara key={captura} portadaUri={portadaUri} setPortadaUri={setPortadaUri} />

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
});
