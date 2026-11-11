# BookVault

Aplicación móvil de biblioteca personal desarrollada con **React Native y Expo** como proyecto integrador de Desarrollo de Aplicaciones Móviles.

## Primera entrega: versión 0.1.0

Primer avance centrado en el hito de la **Semana 3**: una pantalla con formulario controlado, validación y alta/baja de elementos en una lista de estado. Permite registrar **libros, manga, cómics y novelas gráficas**.

- Formulario con título, autor y selección de formato.
- Validación de campos obligatorios, incluidos textos compuestos solo por espacios.
- Listado de publicaciones con identificadores únicos y contador actualizado.
- Eliminación con confirmación; cancelar conserva el registro.
- Mensajes de resultado y estado de biblioteca vacía.
- Diseño con Flexbox, área segura y adaptación al teclado.

**Los registros se mantienen únicamente en memoria durante la sesión. Cerrar o recargar la aplicación los elimina.** Todas las publicaciones empiezan como pendientes de lectura. Esta entrega todavía no implementa el MVP completo de la ERS.

## Ejecutar

Requisitos: Node.js LTS, npm y Expo Go compatible con **Expo SDK 58**, o un emulador Android configurado como en clase.

```bash
git clone https://github.com/RubenDarioPy/BookVault.git
cd BookVault
npm ci
npm start
```

Escanear el QR desde Expo Go o pulsar `a` con el emulador Android abierto. También se puede ejecutar `npm run android`. La instalación inicial necesita internet; después, las funciones de esta versión no consultan servidores ni APIs. Metro debe estar accesible para cargar el proyecto en Expo Go.

La vista web está disponible como apoyo para revisar la interfaz:

```bash
npm run web
```

Para comprobar las dependencias y generar el bundle de Android:

```bash
npx expo install --check
npx expo export --platform android
```

## Estructura

```text
BookVault/
├── App.js                              # Área segura y pantalla principal
├── index.js                            # Entrada de Expo
├── app.json                            # Configuración del proyecto
├── components/
│   ├── FormularioPublicacion.js         # Campos controlados y validación
│   └── TarjetaPublicacion.js            # Datos y acción de eliminar
├── data/
│   └── formatos.js                     # Formatos y etiquetas
├── screens/
│   └── BibliotecaScreen.js             # Lista de estado y confirmación
└── docs/
    └── primera-entrega.md               # Alcance, trazabilidad y comprobaciones
```

## Contenidos de clase aplicados

Se tomaron como referencia las clases y los manuales disponibles en el directorio de estudio; no se redistribuyen sus PDFs en el repositorio.

| Material | Aplicación en este avance |
| --- | --- |
| Clase 1 | Proyecto Expo, JavaScript/JSX y ejecución con Expo Go |
| Clase 2 | `View`, `Text`, `Pressable`, `StyleSheet` y Flexbox |
| Clase 3, pp. 7-24 y 31-33 | `TextInput`, `useState`, eventos, validación y lista con altas/bajas; entrega en GitHub |
| Manual del capítulo 4 | `flex`, `flexDirection`, `flexShrink`, `gap` y `flexWrap` |
| Manual del capítulo 5, pp. 1-3 y 6 | `SafeAreaView`, `Modal`, `KeyboardAvoidingView` y `FlatList` |
| Manual del capítulo 5, parte 2, pp. 9-16 | Selección mediante botones, arreglos de estado y eliminación con `filter` |

Se mantiene una sola pantalla para este hito. La navegación Stack/Tabs del manual del capítulo 3 queda para una entrega posterior, junto con las demás pantallas.

## Cámara de portada

Al registrar una publicación se puede fotografiar una portada de forma opcional. El permiso se solicita al pulsar «Fotografiar portada». La imagen puede previsualizarse, cambiarse o quitarse antes de añadirla; al guardarla aparece en la tarjeta. Si se deniega el permiso, se puede continuar sin foto y habilitarlo desde los ajustes del dispositivo.

Las publicaciones se guardan solo en memoria y las fotos se crean en la caché temporal de la aplicación: no están garantizadas después de cerrar o recargar. Para comprobar la cámara, usar Expo Go en un dispositivo físico con cámara.
