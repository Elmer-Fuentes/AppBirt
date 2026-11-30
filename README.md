# AppBird

**Autor:** Elmer Fuentes  
**Estudiante:** Elmer Leonel De La Cruz Fuentes  
**Carné:** 25001787  
**Universidad:** Universidad Galileo  
**Curso:** Introducción al desarrollo de aplicaciones móviles  
**Actividad:** Actividad No. 5

## Descripción

AppBird es una aplicación web orientada a móviles que consulta grabaciones de aves registradas en Guatemala mediante Xeno-canto. Presenta datos de cada registro, busca una fotografía coincidente por nombre de especie en Wikimedia Commons y permite escuchar el audio cuando está disponible. Las fotos muestran autor, licencia y enlace a su ficha original; si no hay coincidencia precisa, no se inventa una imagen.

La app incluye un botón flotante para instalar AppBird en el teléfono. En Android y navegadores de escritorio abre la instalación nativa cuando el navegador la habilita; en iPhone presenta los pasos para agregarla desde Safari. Un service worker almacena el shell de la aplicación para que abra sin conexión; consultar registros y reproducir audios requiere Internet.

## Tecnologías

React, Vite, JavaScript, CSS, Fetch API y Xeno-canto API v3.

## Configuración del API

Se requiere una API key personal de Xeno-canto. Crea un archivo `.env` en la raíz del proyecto con:

```env
VITE_XENO_CANTO_API_KEY=SU_API_KEY
```

Puedes copiar `.env.example` como punto de partida. El archivo `.env` está excluido de Git; no lo compartas ni lo incluyas en una entrega pública. Aunque la variable tiene el prefijo `VITE_` solicitado en la actividad, el código cliente no la lee: solo la configuración del servidor Vite la usa. Mantén la clave local y no publiques el archivo `.env`.

La clave se lee desde el servidor y la aplicación no la envía directamente desde el navegador. La consulta combina `cnt:guatemala` y `grp:birds`. El audio se sirve mediante una ruta de servidor que acepta únicamente URLs de descarga de Xeno-canto. Las fotos se buscan en Wikimedia Commons por nombre de especie y se muestran con atribución cuando hay una coincidencia. `npm run dev` y `npm run preview` habilitan proxies locales de Vite; en Vercel las rutas `/api/*` usan funciones Node.js.

## Publicación en Vercel

El proyecto incluye `vercel.json` y las funciones de servidor en `api/`. Importa el repositorio en Vercel y configura `XENO_CANTO_API_KEY` en **Settings → Environment Variables** para Production (y Preview si corresponde). No uses el prefijo `VITE_` para la variable de producción. Después de guardarla, crea un nuevo deployment. Consulta los pasos en [entrega/GUIA_EJECUCION.md](entrega/GUIA_EJECUCION.md).

## Instalación y ejecución

```bash
npm install
npm run dev
```

Abre la URL local que indique Vite, normalmente `http://localhost:5173/`.

## Compilación

```bash
npm run build
```

Vite genera la versión de producción en `dist/`. La carpeta `dist/` no forma parte del ZIP de entrega.

## Entrega académica

El informe final está en `entrega/INFORME_APPBIRD_25001787.pdf`. La guía paso a paso está en `entrega/GUIA_EJECUCION.md`; las capturas de ejecución, en `entrega/capturas/`.
