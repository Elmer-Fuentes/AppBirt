"""Genera el informe PDF de AppBird con capturas PNG reales usando solo Python stdlib."""
from pathlib import Path
import struct

ROOT = Path(__file__).resolve().parent
SCREENSHOTS = ROOT / 'capturas'
OUTPUT = ROOT / 'INFORME_APPBIRD_25001787.pdf'
PAGE_W, PAGE_H = 612, 792
objects = [None]


def add_object(data=b''):
    objects.append(data if isinstance(data, bytes) else data.encode('latin-1'))
    return len(objects) - 1


def set_object(index, data):
    objects[index] = data if isinstance(data, bytes) else data.encode('latin-1')


def pdf_text(text):
    return text.encode('cp1252', errors='replace').hex().upper()


def png_rgb(path):
    raw = path.read_bytes()
    if raw[:8] != b'\x89PNG\r\n\x1a\n':
        raise ValueError(f'No es PNG: {path}')
    pos, chunks, width, height, color = 8, [], None, None, None
    while pos < len(raw):
        size = struct.unpack('>I', raw[pos:pos + 4])[0]
        kind = raw[pos + 4:pos + 8]
        data = raw[pos + 8:pos + 8 + size]
        if kind == b'IHDR':
            width, height, depth, color, compression, filtering, interlace = struct.unpack('>IIBBBBB', data)
            if depth != 8 or color != 2 or interlace != 0:
                raise ValueError(f'Formato PNG no compatible: {path}')
        elif kind == b'IDAT':
            chunks.append(data)
        elif kind == b'IEND':
            break
        pos += size + 12
    return width, height, b''.join(chunks)


def stream_object(dictionary, stream):
    if isinstance(dictionary, str):
        dictionary = dictionary.encode('ascii')
    return (dictionary + f' /Length {len(stream)} >>\nstream\n'.encode('ascii')
            + stream + b'\nendstream')


font_regular = add_object(b'<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>')
font_bold = add_object(b'<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>')
font_serif = add_object(b'<< /Type /Font /Subtype /Type1 /BaseFont /Times-Roman /Encoding /WinAnsiEncoding >>')
font_serif_bold = add_object(b'<< /Type /Font /Subtype /Type1 /BaseFont /Times-Bold /Encoding /WinAnsiEncoding >>')
pages_id = add_object()
page_ids = []


def add_page():
    page_id = add_object()
    page_ids.append(page_id)
    commands = [
        'q 0.965 0.976 0.957 rg 0 0 612 792 re f Q',
        'q 0.18 0.35 0.27 RG 38 748 m 574 748 l S Q',
        'BT /F2 9 Tf 0.18 0.35 0.27 rg 38 763 Td <41705042495244> Tj ET',
    ]
    return page_id, commands


def text(commands, value, x, y, size=11, font='F1', color='0.20 0.27 0.23'):
    commands.append(f'BT /{font} {size} Tf {color} rg {x:.2f} {y:.2f} Td <{pdf_text(value)}> Tj ET')


def paragraph(commands, value, y, size=11, leading=16, x=48, max_width=515, font='F1', color='0.20 0.27 0.23'):
    words, lines, line = value.split(), [], ''
    max_chars = int(max_width / (size * 0.49))
    for word in words:
        candidate = f'{line} {word}'.strip()
        if len(candidate) > max_chars and line:
            lines.append(line)
            line = word
        else:
            line = candidate
    if line:
        lines.append(line)
    for current in lines:
        text(commands, current, x, y, size=size, font=font, color=color)
        y -= leading
    return y - 7


def heading(commands, value, y, size=20):
    text(commands, value, 48, y, size=size, font='F4', color='0.14 0.25 0.20')
    return y - size - 12


def add_picture(commands, path, x, y, width, height):
    iw, ih, image_stream = png_rgb(path)
    image_id = add_object(stream_object(
        f'<< /Type /XObject /Subtype /Image /Width {iw} /Height {ih} /ColorSpace /DeviceRGB '
        '/BitsPerComponent 8 /Filter /FlateDecode '
        f'/DecodeParms << /Predictor 15 /Colors 3 /BitsPerComponent 8 /Columns {iw} >>'.encode('ascii'),
        image_stream))
    commands.append(f'q {width:.2f} 0 0 {height:.2f} {x:.2f} {y:.2f} cm /Im{image_id} Do Q')
    return image_id


def finish_page(page_id, commands, images=()):
    text(commands, f'Universidad Galileo · Actividad No. 5 · Carné 25001787', 48, 26, size=8, color='0.38 0.46 0.40')
    content = ('\n'.join(commands)).encode('ascii')
    content_id = add_object(stream_object(b'<<', content))
    xobjects = ' '.join(f'/Im{i} {i} 0 R' for i in images)
    resources = f'<< /Font << /F1 {font_regular} 0 R /F2 {font_bold} 0 R /F3 {font_serif} 0 R /F4 {font_serif_bold} 0 R >> /XObject << {xobjects} >> >>'
    set_object(page_id, f'<< /Type /Page /Parent {pages_id} 0 R /MediaBox [0 0 {PAGE_W} {PAGE_H}] /Resources {resources} /Contents {content_id} 0 R >>')


def text_page(title, sections):
    page_id, commands = add_page()
    y = heading(commands, title, 710, 24)
    for label, body in sections:
        y = heading(commands, label, y, 15)
        y = paragraph(commands, body, y, size=10.5, leading=15)
    finish_page(page_id, commands)


cover, c = add_page()
text(c, 'UNIVERSIDAD GALILEO', 48, 681, size=11, font='F2', color='0.28 0.43 0.32')
text(c, 'ACTIVIDAD NO. 5', 48, 649, size=11, font='F2', color='0.47 0.54 0.46')
text(c, 'AppBird', 48, 570, size=48, font='F4', color='0.14 0.25 0.20')
text(c, 'Aves y sonidos de Guatemala', 50, 536, size=17, font='F3', color='0.33 0.43 0.36')
c.append('q 0.18 0.35 0.27 rg 48 496 72 3 re f Q')
text(c, 'INFORME DE DESARROLLO', 48, 459, size=10, font='F2', color='0.25 0.34 0.28')
text(c, 'Estudiante: Elmer Leonel De La Cruz Fuentes', 48, 423, size=12)
text(c, 'Carné: 25001787', 48, 401, size=12)
text(c, 'Curso: Introducción al desarrollo de aplicaciones móviles', 48, 379, size=11)
text(c, 'React · Vite · Xeno-canto API v3 · Wikimedia Commons', 48, 310, size=10, color='0.34 0.43 0.37')
paragraph(c, 'Aplicación web adaptable para consultar grabaciones de aves registradas en Guatemala, con fotografías atribuidas cuando están disponibles y controles de audio.', 270, size=12, leading=18, max_width=480)
finish_page(cover, c)

text_page('1. Propósito y desarrollo', [
    ('Objetivo', 'Desarrollar una aplicación web móvil que consulte registros reales de aves de Guatemala mediante un servicio REST y los presente de forma clara en teléfonos, tabletas y escritorio.'),
    ('Tecnologías', 'React organiza la interfaz en componentes; Vite ofrece el servidor local y compila los recursos estáticos. Fetch consume la API y procesa la respuesta JSON. CSS responsive adapta la cuadrícula y la lectura a cada tamaño.'),
    ('Experiencia', 'La pantalla inicial presenta AppBird y permite iniciar la consulta. El listado muestra diez registros inicialmente y permite revelar más. Cada tarjeta incluye los datos de especie y grabación disponibles y, si hay un archivo válido, un reproductor HTML5 controlado por el usuario.'),
    ('Fotos', 'La aplicación busca fotografías de la especie en Wikimedia Commons. Muestra una imagen cuando hay coincidencia por nombre y conserva el crédito, la licencia disponible y el enlace al origen. La disponibilidad puede variar según la especie y la respuesta del servicio.'),
])

text_page('2. API, privacidad y publicación', [
    ('Xeno-canto API v3', 'La consulta combina cnt:guatemala y grp:birds. La API key se envía desde el servidor, nunca desde el código cliente. En desarrollo local se configura en .env mediante VITE_XENO_CANTO_API_KEY. El archivo .env está excluido de Git y de la entrega.'),
    ('Rutas de servidor', 'Las funciones api/xeno-canto.js, api/xeno-canto-audio.js y api/bird-image.js permiten que Vercel atienda datos, audio y búsqueda de imágenes. El proxy Vite se conserva para el entorno local. La variable de producción se llama XENO_CANTO_API_KEY y se configura en las variables privadas del proyecto Vercel.'),
    ('Audio', 'El reproductor usa los archivos originales de Xeno-canto mediante una ruta de servidor. No reproduce automáticamente y conserva el control manual de reproducción, pausa y volumen.'),
    ('Límite de despliegue', 'La configuración de Vercel está preparada, pero el despliegue de producción requiere autenticar una cuenta, configurar la variable secreta y publicar el proyecto. No se incluye una URL de producción hasta completar y verificar ese proceso.'),
])

text_page('3. Diseño adaptable y verificación', [
    ('Responsive', 'La cuadrícula dispone una columna en móvil, dos en tableta, tres en escritorio y hasta cuatro en pantallas extra anchas. El contenedor amplía su ancho en pantallas grandes y conserva márgenes fluidos en dispositivos pequeños.'),
    ('Instalación como app', 'AppBird incluye manifiesto, iconos y un service worker que conserva el shell de la aplicación. El botón flotante solicita la instalación en navegadores compatibles y explica cómo agregarla desde Safari en iPhone. La consulta de registros y el audio siguen necesitando Internet.'),
    ('Compilación', 'La compilación de producción se ejecutó con npm run build y finalizó correctamente tras los cambios de diseño.'),
    ('Comprobaciones previas registradas', 'El historial de preparación documenta una consulta real a Xeno-canto que respondió HTTP 200 con registros, navegación en anchos de 320, 375, 390, 768 y 1024 píxeles sin desbordamiento horizontal, y carga de metadatos de audio. Estas comprobaciones corresponden al estado anterior a la incorporación de las funciones Vercel.'),
    ('Pendiente de comprobar', 'No se certifica reproducción audible en este informe. Tampoco se presenta el despliegue en Vercel como completado; las funciones nuevas deben probarse en producción después de configurar la variable secreta.'),
    ('Reflexión y conclusión', 'La actividad permitió practicar consumo de API REST, lectura de JSON, separación entre servicios y componentes, manejo de credenciales y diseño móvil. AppBird integra datos de aves y audio en una interfaz adaptable; requiere conexión a Internet, una clave válida de Xeno-canto y disponibilidad de servicios externos.'),
])

text_page('4. Referencias', [
    ('Servicios y documentación', 'Xeno-canto API: https://xeno-canto.org/explore/api. Wikimedia Commons API: https://commons.wikimedia.org/wiki/API:Main_page. Vercel: https://vercel.com/docs/project-configuration/vercel-json y https://vercel.com/docs/environment-variables.'),
    ('Tecnologías y PWA', 'React: https://react.dev/. Vite: https://vite.dev/. MDN, aplicaciones web progresivas instalables: https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Making_PWAs_installable.'),
    ('Material académico', 'Material del curso Introducción al desarrollo de aplicaciones móviles, Universidad Galileo.'),
])

screens = [
    ('Pantalla inicial · móvil', '01-inicio-movil.png', 'Vista real de bienvenida en teléfono.'),
    ('Listado de aves · móvil', '02-listado-aves-movil.png', 'Tarjetas de registros en una columna.'),
    ('Reproductor de audio · móvil', '03-reproductor-audio.png', 'Control HTML5 para una grabación disponible.'),
    ('Listado · tableta', '04-listado-tablet.png', 'Distribución registrada en formato tableta.'),
    ('Listado · escritorio', '05-listado-escritorio.png', 'Captura de escritorio tomada durante el desarrollo.'),
]
for title, filename, caption in screens:
    page_id, commands = add_page()
    text(commands, title, 48, 708, size=19, font='F4', color='0.14 0.25 0.20')
    path = SCREENSHOTS / filename
    iw, ih, _ = png_rgb(path)
    max_w, max_h = 470, 620
    scale = min(max_w / iw, max_h / ih)
    width, height = iw * scale, ih * scale
    x, y = (PAGE_W - width) / 2, 62 + (max_h - height) / 2
    image_id = add_picture(commands, path, x, y, width, height)
    text(commands, caption, 48, 48, size=9, color='0.38 0.46 0.40')
    finish_page(page_id, commands, [image_id])

set_object(pages_id, f'<< /Type /Pages /Count {len(page_ids)} /Kids [' + ' '.join(f'{i} 0 R' for i in page_ids) + '] >>')
catalog_id = add_object(f'<< /Type /Catalog /Pages {pages_id} 0 R >>')
info_id = add_object('<< /Title <41707042697264202D20496E666F726D652041637469766964616420352> /Author <456C6D6572204C656F6E656C204465204C61204372757A204675656E746573> /Subject <417665732064652047756174656D616C61202D20556E6976657273696461642047616C696C656F> >>')
pdf = bytearray(b'%PDF-1.4\n%\xe2\xe3\xcf\xd3\n')
offsets = [0]
for number, obj in enumerate(objects[1:], start=1):
    offsets.append(len(pdf))
    pdf.extend(f'{number} 0 obj\n'.encode('ascii'))
    pdf.extend(obj)
    pdf.extend(b'\nendobj\n')
xref = len(pdf)
pdf.extend(f'xref\n0 {len(objects)}\n0000000000 65535 f \n'.encode('ascii'))
for offset in offsets[1:]:
    pdf.extend(f'{offset:010d} 00000 n \n'.encode('ascii'))
pdf.extend(f'trailer\n<< /Size {len(objects)} /Root {catalog_id} 0 R /Info {info_id} 0 R >>\nstartxref\n{xref}\n%%EOF\n'.encode('ascii'))
OUTPUT.write_bytes(pdf)
print(f'PDF generado: {OUTPUT} ({len(page_ids)} páginas, {len(pdf):,} bytes)')
