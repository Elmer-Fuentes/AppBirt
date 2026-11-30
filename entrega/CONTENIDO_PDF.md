# Actividad No. 5 · AppBird

**Universidad Galileo**  
**Curso:** Introducción al desarrollo de aplicaciones móviles  
**Estudiante:** Elmer Leonel De La Cruz Fuentes  
**Carné:** 25001787

## Introducción y objetivo

AppBird es una aplicación web adaptable para consultar grabaciones de aves registradas en Guatemala. El proyecto conecta datos reales de un servicio REST con una interfaz móvil y controles de audio del navegador.

## Desarrollo

La aplicación se implementó con React y Vite. Los componentes separan la navegación, la pantalla de inicio, los estados de consulta y las tarjetas de registros. La interfaz usa CSS responsive: en teléfono presenta una columna, en tableta dos y, en pantallas amplias, distribuye las tarjetas en tres o cuatro columnas. El contenedor se expande con el ancho disponible sin perder márgenes en pantallas pequeñas.

Al solicitar registros, la aplicación consulta Xeno-canto y muestra inicialmente diez resultados; el botón «Ver más» añade registros. Las tarjetas presentan nombre común y científico, familia, ubicación, grabador, fecha y tipo, cuando el dato está disponible. Si existe una grabación compatible se ofrece un reproductor de audio HTML5 con controles manuales.

## API y configuración

La aplicación usa Xeno-canto API v3 con la consulta `cnt:guatemala grp:birds`. La API key se mantiene fuera del código cliente y de los archivos de entrega. En desarrollo local se configura en `.env` como `VITE_XENO_CANTO_API_KEY`; en Vercel la función de servidor lee `XENO_CANTO_API_KEY` desde la configuración privada del proyecto.

Las rutas del servidor consultan Xeno-canto, transmiten audio con soporte para solicitudes parciales y buscan fotografías en Wikimedia Commons. La aplicación solicita imágenes por especie y, cuando encuentra coincidencia, muestra el crédito, la licencia disponible y el vínculo a la ficha de origen. Las fotografías dependen de la disponibilidad de resultados de Commons.

## Diseño adaptable y capturas

La cuadrícula cambia según el espacio disponible: una columna en teléfonos, dos en tabletas, tres en escritorio y cuatro en pantallas extra anchas. Las capturas adjuntas se tomaron de la aplicación en ejecución y documentan las vistas móvil, tableta, escritorio, listado y audio. Se incluyen las capturas existentes en `capturas/`; cada una representa el estado real observado en el momento de su toma.

## Instalación en el móvil

AppBird incluye un manifiesto web, iconos para dispositivos y un service worker que guarda el shell de la aplicación. El botón flotante solicita la instalación nativa cuando el navegador ofrece esa opción. En iPhone muestra los pasos para agregarla a la pantalla de inicio desde Safari. El shell puede abrirse sin conexión; consultar nuevas grabaciones y cargar recursos externos necesita Internet.

## Verificación

- `npm run build`: completó correctamente después de los cambios de diseño.
- El estado anterior del proyecto documenta la consulta real a Xeno-canto con HTTP 200, la respuesta con registros, la carga de metadatos de audio y la comprobación de anchos móviles y de escritorio sin desbordamiento horizontal.
- Las funciones de Vercel se añadieron para producción; su despliegue no se considera verificado hasta configurar la variable secreta y publicar el proyecto.
- La reproducción audible del audio no se certifica en este informe. Los reproductores son controlados manualmente por el usuario.

## Reflexión

La actividad permitió practicar el consumo de una API REST, el procesamiento de JSON y la separación entre interfaz y servicios. También mostró la importancia de adaptar la distribución y legibilidad a diferentes pantallas, proteger credenciales y conservar la atribución de recursos externos. La consulta depende de Internet, de una clave válida para Xeno-canto y de la disponibilidad de los servicios de terceros.

## Conclusión

AppBird reúne registros de aves de Guatemala en una interfaz React adaptable, con fotografías atribuidas cuando están disponibles y reproductores para grabaciones que ofrecen audio. El proyecto queda preparado con rutas de servidor para alojar la aplicación y sus consultas en Vercel. La puesta en producción queda condicionada a configurar la variable secreta de Xeno-canto y completar el despliegue.

## Referencias

- Xeno-canto, API: https://xeno-canto.org/explore/api
- Wikimedia Commons, API: https://commons.wikimedia.org/wiki/API:Main_page
- React: https://react.dev/
- Vite: https://vite.dev/
- Vercel, configuración del proyecto: https://vercel.com/docs/project-configuration/vercel-json
- Vercel, variables de entorno: https://vercel.com/docs/environment-variables
- MDN, aplicaciones web progresivas instalables: https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Making_PWAs_installable
- Material de clase, Introducción al desarrollo de aplicaciones móviles, Universidad Galileo.
