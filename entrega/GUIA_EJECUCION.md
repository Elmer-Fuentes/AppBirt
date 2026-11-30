# Guía de ejecución · AppBird

## Desarrollo local

1. Instala Node.js LTS y abre la carpeta del proyecto en Visual Studio Code.
2. Instala las dependencias con `npm install`.
3. Crea `.env` en la raíz (puedes partir de `.env.example`) y configura tu propia clave:

   ```env
   VITE_XENO_CANTO_API_KEY=TU_API_KEY
   ```

4. Inicia la app con `npm run dev` y abre la URL que indique Vite, normalmente `http://localhost:5173/`.
5. Selecciona **Cargar aves** para consultar la API. La aplicación necesita Internet y una API key válida.
6. Ejecuta `npm run build` para generar `dist/`. Para previsualizar esa compilación localmente usa `npm run preview`; el servidor de vista previa conserva los proxies de desarrollo de Vite.

No compartas `.env`: está excluido del repositorio y de la entrega. Para otro equipo, cada usuario debe configurar su propia API key local.

## Despliegue en Vercel

El proyecto incluye `vercel.json` y funciones Node.js bajo `api/` para las rutas `/api/xeno-canto`, `/api/xeno-canto-audio` y `/api/bird-image`. El directorio `dist/` se publica como contenido estático.

1. Importa el repositorio en Vercel o ejecuta `vercel` desde la carpeta del proyecto y enlázalo a tu cuenta.
2. En **Settings → Environment Variables**, crea `XENO_CANTO_API_KEY` con la clave de Xeno-canto para **Production** (y también Preview si usarás previews). No uses el prefijo `VITE_` en producción.
3. Guarda la variable y vuelve a desplegar para que las funciones reciban la configuración.
4. Abre la URL de producción y comprueba que carga la app, que la consulta de aves responde y que las tarjetas muestran los controles de audio e imágenes cuando están disponibles.

La API key se configura directamente en el panel seguro de Vercel; no se añade a archivos del proyecto ni a Git. El despliegue requiere autenticar Vercel y otorgar acceso al repositorio.

La app es instalable en navegadores compatibles. En Android/Chrome o escritorio, usa el botón flotante **Instalar app** y confirma el diálogo. En iPhone/iPad, abre el sitio con Safari, toca **Compartir → Agregar a pantalla de inicio → Agregar**. El shell de la app queda disponible al abrirla sin conexión; las consultas, fotos externas y audios necesitan Internet.

## Contenido de la entrega

- `entrega/INFORME_APPBIRD_25001787.pdf`: informe con capturas reales.
- `entrega/CONTENIDO_PDF.md`: texto fuente del informe.
- `entrega/capturas/`: capturas de las vistas móvil, tableta, escritorio, listado y reproductor.
