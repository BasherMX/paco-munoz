# Guía de diseño para sitios personales

## Dirección visual

Sistema reutilizable para presentar a una persona, compartir su trayectoria o actividades y facilitar el contacto. El tono es profesional, cercano y directo. La voz, el idioma y los contenidos se adaptan al titular y a su público. Usa datos verificables y no atribuyas cargos, declaraciones ni resultados sin confirmar.

La estética combina una cabecera blanca, fotografía de gran formato, un nombre legible sin fondo sólido y contenido organizado en módulos claros. Personaliza el nombre, las iniciales, la ubicación, la paleta y las fotografías con materiales autorizados. No reutilices marcas, imágenes ni textos de terceros sin permiso.

## Sistema visual

Esta paleta azul es un punto de partida, no un requisito. Modifica los tokens en `:root` de [estilos.css](../estilos.css) y conserva el contraste entre texto, fondos, controles y estados de foco.

| Token | Valor | Uso |
| --- | --- | --- |
| `--navy` | `#14234E` | Texto principal y fondo de la portada |
| `--blue` | `#243F9D` | Titulares de sección, botones y bloque de contacto |
| `--royal` | `#244BD3` | Acentos en tarjetas |
| `--sky` | `#BED0FF` | Acento claro sobre azul |
| `--ice` | `#E5EBF4` | Banda de introducción y sección de comunidad |
| `--paper` | `#F6F7FA` | Fondo general |
| `--muted` | `#465674` | Texto secundario |
| `--line` | `#CAD3E2` | Separadores y bordes de tarjetas |
| `--white` | `#FFFFFF` | Cabecera, tarjetas y texto sobre fondos oscuros |
| `--whatsapp` / `--whatsapp-ink` | `#25D366` / `#063423` | Fondo e ícono/texto de los accesos a WhatsApp |

- **Tipografía:** Segoe UI o la fuente del sistema para el nombre y el cuerpo; Arial Black como primera opción para los titulares de sección. Los tamaños son fluidos con `clamp()`.
- **Composición:** contenedor de hasta `74rem` con márgenes laterales en móvil. Tarjetas y botones redondeados, bordes ligeros y espaciado compacto para facilitar el desplazamiento.
- **Fotografía:** retrato de portada con degradado azul detrás del título para conservar legibilidad. El nombre es texto HTML, no parte de la imagen. Se usan JPEG locales y carga diferida en la galería. No incorporar fotos de stock como si documentaran actividades reales.

## Componentes y orden de la página

1. **Cabecera fija al desplazarse:** monograma con las iniciales, `[Nombre]` y `[Ubicación]` si aporta contexto; menú desplegable en móvil y navegación horizontal en escritorio.
2. **Portada estática:** retrato a gran escala y nombre como texto, sin caja sólida. Una banda clara contiene la introducción, un contacto principal y un enlace para conocer más.
3. **Accesos rápidos:** enlaces a los apartados principales. Ajusta etiquetas y destinos según el contenido disponible.
4. **Sobre mí:** presentación, trayectoria o valores. Elige hasta tres temas que reflejen a la persona, en lugar de repetir atributos genéricos.
5. **Galería:** tarjetas fotográficas para actividades, comunidad o proyectos, con categorías y contexto verificable visibles sin necesidad de pasar el cursor.
6. **Publicaciones:** notas, novedades o reflexiones en tarjetas desplegables con `<details>` y `<summary>` nativos. Omite este módulo si no hay contenido.
7. **Contacto:** bloque de alto contraste con los canales autorizados, como correo, redes o WhatsApp. Si hay WhatsApp, el acceso flotante mide `60px`, usa un ícono SVG y apunta al mismo número que el botón de contacto. Si no está configurado, omite ambos botones.
8. **Pie:** identificación del sitio personal, sección desplegable de privacidad y enlace para volver arriba.

## Diseño responsivo e interacción

| Ancho | Comportamiento |
| --- | --- |
| Menos de `38rem` | Secciones y tarjetas en una columna; menú compacto; portada con retrato adaptativo |
| Desde `38rem` | Galería de dos columnas; valores en tres columnas; la introducción y el botón de portada comparten fila |
| Desde `52rem` | Menú horizontal; portada panorámica; secciones de perfil y contacto en dos columnas; galería y publicaciones en tres |

- Verifica cada adaptación de `320px` a `1440px`. Comprueba los nombres largos, los menús, las fotos y los botones para evitar recortes, desbordamiento y superposición con el acceso flotante.
- Las animaciones son breves: entrada del titular y el retrato, aparición al desplazarse y apertura de publicaciones. Se respeta `prefers-reduced-motion`; no hay carrusel automático.
- Conservar el enlace para saltar al contenido, el foco visible, el cierre del menú con Escape y los textos alternativos. El contenido, los desplegables y los enlaces de WhatsApp no dependen de JavaScript.

## Archivos de referencia

- [index.html](../index.html): estructura, textos, fotos y enlaces.
- [estilos.css](../estilos.css): paleta, escalas, composición y estados interactivos.
- [sitio.js](../sitio.js): menú móvil y activación de animaciones con `IntersectionObserver`.
- [README.md](../README.md): personalización y comprobaciones previas a publicar.
