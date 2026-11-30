# Guía de ejecución · AppBird

1. Instala Node.js (versión LTS) desde [nodejs.org](https://nodejs.org/).
2. Descomprime `AppBird_25001787.zip`.
3. Abre la carpeta `AppBird_25001787` en Visual Studio Code.
4. Abre una terminal integrada desde **Terminal > Nueva terminal**.
5. Instala las dependencias:

   ```bash
   npm install
   ```

6. Crea un archivo llamado `.env` en la raíz del proyecto (al mismo nivel que `package.json`). Puedes copiar `.env.example`.
7. Solicita/consulta tu API key de Xeno-canto y agrega esta línea, sustituyendo el valor de ejemplo por tu clave:

   ```env
   VITE_XENO_CANTO_API_KEY=SU_API_KEY
   ```

   No compartas ese archivo. Reinicia Vite si cambias la variable mientras el servidor está activo.
8. Inicia la aplicación:

   ```bash
   npm run dev
   ```

9. Abre la URL indicada por Vite, normalmente `http://localhost:5173/`.
10. Pulsa **Cargar aves** para consultar los registros.
11. Comprueba que aparezcan las tarjetas, las fotografías con sus créditos cuando se encuentra una coincidencia, y los reproductores en registros con audio. La aplicación requiere Internet; la consulta a Xeno-canto requiere una API key válida.
12. La aplicación usa un proxy local de Vite para enviar la clave a Xeno-canto sin exponerla en el navegador ni tener problemas de CORS. Para usar la compilación, ejecuta `npm run preview`; abrir `dist/` directamente como archivos no inicia el proxy.
13. Para compilar la aplicación ejecuta:

   ```bash
   npm run build
   ```

14. La versión compilada queda en `dist/`.

La API key ya está configurada en el entorno de desarrollo usado para preparar esta entrega. Para ejecutar el proyecto en otro equipo, cada usuario debe obtener su propia clave y colocarla localmente en `.env`; ese archivo no se incluye en el ZIP.
