import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import BibliotecaScreen from '../screens/BibliotecaScreen';
import CatalogoScreen from '../screens/CatalogoScreen';
import ObraScreen from '../screens/ObraScreen';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerTintColor: '#285B45', contentStyle: { backgroundColor: '#F5F4EF' } }}>
        <Stack.Screen name="Biblioteca" component={BibliotecaScreen} options={{ title: 'Mi biblioteca' }} />
        <Stack.Screen name="Catalogo" component={CatalogoScreen} options={{ title: 'Explorar libros' }} />
        <Stack.Screen name="Obra" component={ObraScreen} options={{ title: 'Ficha de la obra' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
