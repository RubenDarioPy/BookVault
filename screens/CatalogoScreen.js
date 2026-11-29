import { useState } from 'react';
import { Button, FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { BUSQUEDA_INICIAL } from '../constants/catalogo';
import { buscarObras } from '../services/catalogo';
import useConsulta from '../hooks/useConsulta';
import EstadoConsulta from '../components/EstadoConsulta';

export default function CatalogoScreen({ navigation }) {
  const [texto, setTexto] = useState(BUSQUEDA_INICIAL);
  const [consulta, setConsulta] = useState(BUSQUEDA_INICIAL);
  const resultado = useConsulta(buscarObras, consulta);
  function buscar() {
    if (texto.trim() === consulta) resultado.reintentar();
    else if (texto.trim()) setConsulta(texto.trim());
  }
  return (
    <View style={styles.pantalla}>
      <Text style={styles.titulo}>Catálogo de Open Library</Text>
      <TextInput accessibilityLabel="Título o autor" placeholder="Título o autor" value={texto}
        onChangeText={setTexto} returnKeyType="search" onSubmitEditing={buscar} style={styles.entrada} />
      <Button title="Buscar" color="#285B45" onPress={buscar} disabled={!texto.trim()} />
      {resultado.cargando || resultado.error ? <EstadoConsulta {...resultado} /> : (
        <FlatList data={resultado.datos} keyExtractor={obra => obra.id}
          ListEmptyComponent={<Text>No se encontraron obras para «{consulta}».</Text>}
          renderItem={({ item }) => (
            <Pressable accessibilityRole="button" style={styles.fila} onPress={() => navigation.navigate('Obra', item)}>
              <Text style={styles.nombre}>{item.titulo}</Text>
              <Text>{item.autor}</Text>
            </Pressable>
          )} />
      )}
    </View>
  );
}
const styles = StyleSheet.create({
  pantalla: { flex: 1, padding: 18, gap: 12 },
  titulo: { fontSize: 22, fontWeight: 'bold', color: '#203C32' },
  entrada: { padding: 12, borderWidth: 1, borderColor: '#AAB6AD', borderRadius: 8, backgroundColor: '#FFF' },
  fila: { padding: 14, backgroundColor: '#FFF', borderRadius: 10, marginBottom: 8, gap: 4 },
  nombre: { color: '#203C32', fontWeight: 'bold', fontSize: 17 },
});
