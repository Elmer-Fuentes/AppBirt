# Contenido para el PDF — Actividad No. 5: AppBird

## Portada

**Universidad Galileo**  
**Actividad No. 5 · AppBird**  
**Estudiante:** Elmer Leonel De La Cruz Fuentes  
**Carné:** 25001787  
**Curso:** Introducción al desarrollo de aplicaciones móviles

## Introducción

Las aplicaciones web móviles permiten consultar información desde el navegador del teléfono sin instalar una aplicación desde una tienda. Una interfaz adaptable facilita el acceso en distintos tamaños de pantalla, y las mejoras pueden publicarse para todos los usuarios desde una misma versión. Esta modalidad también depende de una conexión a Internet para obtener información actualizada.

## Objetivo

Desarrollar una aplicación web móvil que permita consultar registros reales de aves de Guatemala mediante un servicio REST.

## Desarrollo

La interfaz se construyó con React, usando componentes para separar la cabecera, las vistas, los estados de carga y las tarjetas de aves. Vite proporciona el entorno de desarrollo y la compilación. Una capa de servicio realiza la petición HTTP con Fetch, recibe la respuesta JSON y entrega las grabaciones a la interfaz. El CSS parte de pantallas pequeñas y se adapta progresivamente a tabletas y escritorio.

## Servicio REST

La guía inicial de la actividad proponía Xeno-canto API v2. De acuerdo con el contexto explicado en clase, esta implementación utiliza API v3, que requiere una API key. La consulta combina `cnt:guatemala` y `grp:birds`, para mostrar grabaciones de aves registradas en Guatemala. La clave se configura localmente mediante `VITE_XENO_CANTO_API_KEY`; no debe escribirse en el informe ni compartirse. La configuración del servidor Vite la envía mediante un proxy local para evitar el bloqueo CORS del navegador y no incorporar la clave en el código cliente. El proxy también sirve los archivos de audio originales que proporciona Xeno-canto.

## Pantalla inicial

La pantalla de inicio presenta el nombre AppBird, el propósito de la aplicación, los datos del estudiante y un botón amplio para cargar los registros.

## Listado

Los resultados se presentan en tarjetas con nombre común, nombre científico, familia, ubicación, país, responsable de la grabación, fecha y tipo de vocalización cuando esos datos están disponibles. Cada tarjeta también busca una foto por nombre de especie en Wikimedia Commons. Solo se muestra cuando el título del archivo coincide con el nombre común o científico; se presenta autor, licencia y enlace al origen. La lista inicia con diez resultados y el botón «Ver más» revela grupos adicionales.

## Audio

Cuando la respuesta incluye una URL de audio HTTP válida, se muestra el control nativo del navegador. El usuario decide cuándo reproducir o pausar y puede ajustar el volumen. No se inicia audio automáticamente; si la URL no está disponible, la tarjeta lo indica.

## Diseño responsive

El diseño organiza el contenido en una columna en teléfonos, conserva controles táctiles amplios y permite que los textos largos se ajusten. En pantallas más anchas centra el contenido, limita su ancho y distribuye las tarjetas en dos columnas. Las reglas responsive permiten adaptarse desde 320 px.

## Pruebas

Pruebas realizadas en el entorno de desarrollo:

- Carga exitosa con una API key válida: completada; el servicio respondió HTTP 200 y devolvió registros.
- Error de red y reintento: la interfaz muestra un mensaje y permite reintentar.
- Ausencia de API key y reintento: probados en Chrome; aparece el mensaje «No se ha configurado la API key de Xeno-canto.» y el botón vuelve a consultar.
- Respuesta sin registros: interfaz preparada para informar que no se encontraron registros.
- Diseño móvil y distintos anchos: validado en navegador en 320, 375, 390, 768 y 1024 px sin desbordamiento horizontal.
- Audio: el proxy local entregó una respuesta MP3 válida y Chrome cargó metadatos de una grabación. El control permanece manual; no se reproduce automáticamente.
- Imágenes: búsqueda probada con dos especies reales; Commons devolvió fotografías y créditos/licencias coincidentes.

## Opinión y reflexión personal

Al realizar esta actividad comprendí que una aplicación web puede ofrecer una experiencia cómoda en el teléfono sin requerir instalación. También aprendí que conectar la interfaz con un servicio externo permite trabajar con información que se actualiza fuera del proyecto. La adaptación del contenido a diferentes anchos exige prestar atención a la lectura y al tamaño de los controles. Como limitación, la consulta necesita Internet y credenciales válidas; además, la disponibilidad y licencia de cada grabación dependen de los datos publicados por sus colaboradores.

## Conclusión

AppBird integra consumo de un servicio REST, lectura de datos JSON y presentación de registros reales en una interfaz adaptable. La actividad permitió practicar la separación del servicio respecto de los componentes, el manejo de estados y errores, el diseño móvil y el uso de controles de audio del navegador.

## Referencias

- Xeno-canto. API. https://xeno-canto.org/explore/api
- React. https://react.dev/
- Vite. https://vite.dev/
- Material del curso Introducción al desarrollo de aplicaciones móviles, Universidad Galileo.

## Capturas incluidas

Las imágenes de `entrega/capturas/` se tomaron durante la ejecución real de la aplicación: pantalla inicial, listado de aves, reproductores de audio, vista tablet y vista escritorio. No se usaron imágenes generadas o simuladas.

