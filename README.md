# Gabo 3D - Impresiones personalizadas

Sitio web promocional para **Gabo**, un emprendimiento de impresión 3D que está comenzando. La página presenta los servicios, el proceso de trabajo, información sobre el creador y un formulario de contacto, todo con un diseño moderno y responsivo.

## 📋 Características

- Diseño **totalmente responsivo** (adaptado a móviles, tablets y escritorio).
- Logo personalizado que combina "Gabo" + "3D" con estilo degradado.
- Secciones: Inicio, Servicios, Cómo funciona, Sobre Gabo, Contacto.
- Formulario de contacto con validación y mensajes de simulación (JavaScript).
- Iconos vectoriales de **Font Awesome**.
- Tipografías de **Google Fonts**: Poppins y Roboto.
- Código separado en **HTML, CSS y JavaScript** para fácil mantenimiento.
- Animaciones sutiles (forma flotante en el hero, hover en tarjetas).

## 🛠️ Tecnologías utilizadas

- HTML5
- CSS3 (variables CSS, Flexbox, Grid, media queries)
- JavaScript (ES6)
- Font Awesome 6
- Google Fonts

## 📁 Estructura del proyecto
gabo3d-web/
│
├── index.html # Página principal
├── css/
│ └── styles.css # Estilos globales y responsivos
├── js/
│ └── script.js # Interactividad (smooth scroll, formulario)
└── README.md # Este archivo


## 🚀 Cómo usar

1. **Clona o descarga** este repositorio.
2. Abre el archivo `index.html` en tu navegador web favorito.
3. Para personalizar:
   - Modifica el **contenido** (textos, enlaces, email) directamente en `index.html`.
   - Ajusta los **colores y estilos** en `css/styles.css` (variables CSS en `:root`).
   - Cambia el **comportamiento** del formulario o el scroll en `js/script.js`.

## 📱 Responsividad

La web se adapta a los siguientes rangos de pantalla:

- **Escritorio**: ≥1025px
- **Tablets**: 769px - 1024px
- **Móviles grandes**: ≤768px
- **Móviles pequeños**: ≤480px

Los puntos de quiebre están definidos en `css/styles.css` al final del archivo, usando `@media` queries.

## 🧩 Personalización

### Colores principales (variables CSS)

Puedes cambiar la paleta de colores editando las variables en `:root` dentro de `styles.css`:

```css
:root {
    --primary: #00a8ff;       /* Color principal (azul) */
    --secondary: #192a56;      /* Color secundario (azul oscuro) */
    --dark: #2f3640;
    --light: #f5f6fa;
    /* ... */
}