# BookVault

Aplicación móvil de biblioteca personal desarrollada con **React Native y Expo** como proyecto integrador de Desarrollo de Aplicaciones Móviles.

## Biblioteca y catálogo

Registrá libros, manga, cómics y novelas gráficas con título, autor y una portada opcional. La biblioteca se guarda en este dispositivo con AsyncStorage y se recupera al abrir la app. La eliminación requiere confirmación.

Desde **Explorar libros en Open Library** podés buscar por título o autor y tocar un resultado para consultar la descripción y los temas. La búsqueda inicial muestra hasta 20 coincidencias para «Julio Verne». Las consultas requieren internet. La biblioteca personal se puede usar sin conexión una vez cargada la app.

## Ejecutar

Requisitos: Node.js LTS, npm y Expo Go compatible con **Expo SDK 58**, o un emulador Android configurado como en clase.

```bash
git clone https://github.com/RubenDarioPy/BookVault.git
cd BookVault
npm ci
npm start
```

Escanear el QR desde Expo Go o pulsar `a` con el emulador Android abierto. También se puede ejecutar `npm run android`. Metro debe estar accesible para cargar el proyecto en Expo Go.

La vista web está disponible como apoyo para revisar la interfaz:

```bash
npm run web
```

Para comprobar las dependencias y generar el bundle de Android:

```bash
npx expo install --check
npx expo export --platform android
```

## Organización del proyecto

| Carpeta | Responsabilidad |
| --- | --- |
| `navigation/` | Stack de biblioteca, catálogo y detalle |
| `screens/` | Interfaz de cada pantalla |
| `components/` | Formulario, cámara, tarjetas y estados de consulta |
| `hooks/` | Carga de la biblioteca y ciclo de las consultas con cancelación y reintento |
| `services/` y `constants/` | Peticiones a Open Library y configuración del catálogo |
| `storage/` | Lectura y escritura en AsyncStorage y gestión de imágenes |
| `data/` | Formatos de publicación |

## Demostración de las clases 5 a 7

1. Registrá una obra. Para adjuntar una portada, tocá **Fotografiar portada**, concedé el permiso y tomá la foto. También podés completar el alta sin imagen.
2. Recargá BookVault. La publicación y su portada deben seguir en la biblioteca. En Android e iOS, la foto guardada se copia desde la caché al directorio de documentos de la app. En web queda en el almacenamiento del navegador para ese sitio.
3. Abrí el catálogo, buscá un título y entrá en su ficha. Volvé para recuperar la lista. Para probar el reintento, cortá la conexión antes de buscar y restablecela antes de tocar **Reintentar**.
4. Eliminá la obra con confirmación y recargá para comprobar la baja.

La clase 5 se refleja en las consultas con `fetch`, la lista y el detalle. La clase 6 aporta permisos de cámara y persistencia. La organización de la navegación, los componentes, el servicio y los hooks sigue el codelab corregido de la clase 7.
