import { ActivityIndicator, Button, Text, View } from 'react-native';

export default function EstadoConsulta({ cargando, error, reintentar }) {
  return (
    <View style={{ padding: 20, gap: 12 }}>
      {cargando ? <ActivityIndicator accessibilityLabel="Cargando" color="#285B45" /> : (
        <>
          <Text accessibilityRole="alert">{error}</Text>
          <Button title="Reintentar" onPress={reintentar} color="#285B45" />
        </>
      )}
    </View>
  );
}
