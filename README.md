# La Divina — Sitio web de Bar & Botanero

Sitio web corporativo para **La Divina Bar & Botanero**, un restaurante/bar. Diseño moderno y responsivo con estética cálida (dorado sobre tonos oscuros), menú completo, galería con carrusel y sección de contacto/reservaciones.

> Proyecto real de desarrollo web, mantenido durante su etapa de producción.

## Demo

Sitio estático: puedes abrir `index.html` directamente en el navegador.
También está publicado con GitHub Pages: https://isaakito.github.io/la-divina-web/

## Características

- **Landing page** con hero, llamada a la acción y navegación fija.
- **Menú completo** (`menu.html`) organizado por categorías.
- **Galería** con carrusel automático en móvil, lightbox y pausa al interactuar.
- **Animaciones al hacer scroll** con `IntersectionObserver` (efecto reveal).
- **Navbar inteligente**: cambia a fondo difuminado al desplazarse y menú hamburguesa en móvil.
- **Secciones**: inicio, menú, galería, estadísticas, ubicación, comunidad y contacto.
- **Diseño responsivo** con `flexbox`/`grid` y tipografías de Google Fonts.

## Tecnologías

| Área | Tecnología |
|---|---|
| Estructura | HTML5 semántico |
| Estilos | CSS3 (variables, grid, flexbox, animaciones) |
| Interactividad | JavaScript (vanilla, sin frameworks) |
| Iconos | Font Awesome 6 |
| Tipografía | Google Fonts (Playfair Display, Outfit) |

## Estructura

- `index.html`: página principal (hero, galería, ubicación y contacto).
- `menu.html`: menú del restaurante.
- `styles.css`: hoja de estilos principal.
- `script.js`: navbar, carrusel, lightbox y animaciones.
- `logo.png`: logotipo.
- `Galeriadivina/`: imágenes de la galería.

## Cómo ejecutarlo

No requiere instalación ni build. Solo abre `index.html` en tu navegador, o sirve la carpeta con un servidor local:

```bash
# Opción con Python
python -m http.server 8000
# Luego abre http://localhost:8000
```

## Autor

**Isaac Aparicio Bravo** — Estudiante de Ingeniería en Ciencias de la Computación.
- GitHub: [@isaakito](https://github.com/isaakito)
- 
