# Primera entrega de BookVault

## Objetivo y límite

Entregar los primeros cambios de un proyecto Expo ejecutable, usando los conceptos ya disponibles en los materiales de clase. El hito de la Clase 3 (p. 31) sirve como alcance: idea definida, formulario controlado, validación con feedback y alta/baja de elementos en una lista de estado.

La idea parte de la ERS BookVault v1.0, de fecha 4 de noviembre de 2026. La ERS describe el proyecto completo; las siguientes funciones son un avance parcial, no una declaración de cumplimiento de todos sus criterios de aceptación.

## Relación con la ERS

| Requisito | Estado en esta entrega |
| --- | --- |
| RF-01: registro manual | Alta básica de título, autor y formato, solo en memoria |
| RF-03: eliminar con confirmación | Implementado para la lista de la sesión |
| RF-04: listar publicaciones | Implementado con `FlatList` |
| RF-06: clasificación por formato | Libro, manga, cómic y novela gráfica |
| RN-01: campos obligatorios | Título y autor se validan con `trim`; siempre hay un formato seleccionado |
| RNF-02 / RNF-08 | Estilos compartidos visualmente, Flexbox, área segura y control del teclado |
| RF-02 / RF-05 / RF-07 a RF-40 | Pendientes para próximas entregas |
| RF-35 a RF-38 / RNF-03 | Sin persistencia ni almacenamiento implementados |

La etiqueta «Pendiente de lectura» es el estado inicial de cada alta. Registrar un manga o un cómic en esta versión registra sus datos generales; todavía no crea tomos, números ni porcentajes. El contador cuenta publicaciones, no volúmenes.

## Decisiones sencillas de implementación

- Un `useState` por campo, como propone la Clase 3.
- La lista vive en `BibliotecaScreen`; el formulario le entrega los datos mediante una función recibida por props.
- El alta usa spread para crear un nuevo arreglo y la baja usa `filter`, sin modificar el arreglo anterior.
- Identificadores secuenciales convertidos a texto; no se usa el índice de la lista como clave ni se reutiliza un ID tras eliminar.
- Confirmación mediante `Modal`, componente presentado en el manual del capítulo 5. Cerrar con Atrás de Android equivale a cancelar.
- `FlatList` contiene el formulario en su encabezado y las publicaciones como elementos. No se anida dentro de otra lista desplazable.
- Dependencias nativas limitadas a Expo, React Native, la barra de estado del proyecto base y el área segura vista en laboratorio. React DOM y React Native Web sirven para la vista web de comprobación.
- Se utiliza JavaScript; no se agregan TypeScript, Context, Redux, servicios de almacenamiento ni gestores de formularios.

## Guion de comprobación manual

1. Abrir la app: aparece la biblioteca vacía y el aviso de datos temporales.
2. Pulsar «Añadir a mi biblioteca» sin completar campos: aparece el error y el contador sigue en cero.
3. Escribir únicamente espacios en título y autor: la operación se rechaza.
4. Completar solo título: el autor sigue siendo obligatorio.
5. Registrar `El principito` / `Antoine de Saint-Exupéry` como Libro: aparece una tarjeta y el contador pasa a uno. El formulario queda limpio.
6. Registrar una publicación de cada uno de los otros tres formatos: cada tarjeta muestra el formato elegido.
7. Usar títulos y autores largos: se ajustan al ancho sin tapar la acción de eliminar.
8. Pulsar «Eliminar» en una tarjeta y luego «Cancelar»: se conservan la publicación y el contador.
9. Repetir y confirmar con «Sí, eliminar»: desaparece solo esa publicación y baja el contador.
10. Añadir otro elemento después de eliminar: las tarjetas siguen independientes.
11. Eliminar todos: vuelve a aparecer el mensaje de biblioteca vacía.
12. Abrir el teclado y desplazarse: se puede acceder a los campos y al botón; comprobar también en pantalla pequeña y con orientación horizontal.
13. En Android, abrir la confirmación y pulsar Atrás: se cierra sin eliminar.
14. Recargar la aplicación: la lista vuelve a cero, de acuerdo con la limitación anunciada.

## Preparar la demostración

Mostrar primero una validación, después un alta, un registro de otro formato, una cancelación y una eliminación confirmada. Explicar dónde se usa `useState`, cómo `onChangeText` controla cada campo y cómo `filter` elimina por ID. Compartir el enlace del repositorio en la tarea.

## Verificaciones realizadas

- `npx expo install --check`: dependencias compatibles con SDK 58.
- `npx expo export --platform android --platform ios --platform web`: bundles generados correctamente, incluidos los bundles Hermes de Android e iOS. Esto verifica compilación, no una instalación nativa.
- Prueba automatizada sobre el bundle web con Playwright: campos vacíos y espacios, autor obligatorio, alta de los cuatro formatos, limpieza del formulario, cancelación y confirmación del borrado, alta después de borrar, retorno al estado vacío y pérdida de registros al recargar. Sin errores de JavaScript.
- Comprobación de desbordamiento horizontal en anchos de 320, 393 y 852 píxeles y revisión de capturas de la interfaz.

**Pendiente de comprobar en un dispositivo:** ejecución en Android/Expo Go, teclado virtual, zonas del sistema y cierre del modal con el botón Atrás. No había un dispositivo o emulador conectado al preparar esta entrega. Las comprobaciones web no reemplazan esta revisión móvil.
