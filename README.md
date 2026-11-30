# AppBird

**Autor:** Elmer Fuentes  
**Estudiante:** Elmer Leonel De La Cruz Fuentes  
**Carné:** 25001787  
**Universidad:** Universidad Galileo  
**Curso:** Introducción al desarrollo de aplicaciones móviles  
**Actividad:** Actividad No. 5

## Descripción

AppBird es una aplicación web orientada a móviles que consulta grabaciones de aves registradas en Guatemala mediante Xeno-canto. Presenta datos de cada registro, busca una fotografía coincidente por nombre de especie en Wikimedia Commons y permite escuchar el audio cuando está disponible. Las fotos muestran autor, licencia y enlace a su ficha original; si no hay coincidencia precisa, no se inventa una imagen.

## Tecnologías

React, Vite, JavaScript, CSS, Fetch API y Xeno-canto API v3.

## Configuración del API

Se requiere una API key personal de Xeno-canto. Crea un archivo `.env` en la raíz del proyecto con:

```env
VITE_XENO_CANTO_API_KEY=SU_API_KEY
```

Puedes copiar `.env.example` como punto de partida. El archivo `.env` está excluido de Git; no lo compartas ni lo incluyas en una entrega pública. Aunque la variable tiene el prefijo `VITE_` solicitado en la actividad, el código cliente no la lee: solo la configuración del servidor Vite la usa. Mantén la clave local y no publiques el archivo `.env`.

La clave se lee en la configuración local de Vite y la petición pasa por `/api/xeno-canto`; la aplicación no la envía directamente desde el navegador. La consulta combina `cnt:guatemala` y `grp:birds`. El audio se sirve mediante un proxy local que acepta únicamente URLs de descarga de Xeno-canto. Las fotos se buscan en Wikimedia Commons por nombre de especie y solo se muestran con atribución y licencia. `npm run dev` y `npm run preview` habilitan estos proxies. Para alojar `dist/` en un servidor estático se necesita un proxy equivalente en ese servidor.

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
