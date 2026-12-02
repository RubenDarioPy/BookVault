import { ScrollView, Text } from 'react-native';
import useConsulta from '../hooks/useConsulta';
import { obtenerObra } from '../services/catalogo';
import EstadoConsulta from '../components/EstadoConsulta';

export default function ObraScreen({ route }) {
  const { id, autor, anio } = route.params;
  const resultado = useConsulta(obtenerObra, id);
  if (resultado.cargando || resultado.error) return <EstadoConsulta {...resultado} />;
  const obra = resultado.datos;
  return (
    <ScrollView contentContainerStyle={{ padding: 20, gap: 14 }}>
      <Text style={{ fontSize: 26, fontWeight: 'bold', color: '#203C32' }}>{obra.titulo}</Text>
      <Text>{autor}</Text>
      {anio != null && <Text>Primera publicación · {anio}</Text>}
      <Text>{obra.descripcion || 'Open Library todavía no tiene una descripción de esta obra.'}</Text>
      {obra.temas && <Text>Temas · {obra.temas}</Text>}
    </ScrollView>
  );
}
