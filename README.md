# MAGNA · Parrilla y Cocina

Sitio web oficial de **MAGNA Parrilla y Cocina**, restaurante de carnes al carbón en
**Turbo, Antioquia — Parque La Iguana, al frente de la Nueva EPS**.

Sitio estático (HTML + CSS + JavaScript puro, sin frameworks ni dependencias de build).
Se puede abrir directamente o publicar en cualquier hosting estático.

---

## Estructura

```
.
├── index.html              # Página única con todas las secciones
├── assets/
│   ├── css/styles.css      # Todos los estilos (variables, grid, responsive, print)
│   ├── js/main.js          # Reveals, pestañas del menú, lightbox, nav, scroll suave
│   └── img/                # Fotografías y logotipos
└── README.md
```

## Secciones

| Sección | Ancla | Contenido |
|---|---|---|
| Portada | `#inicio` | Logotipo oficial, titular, botones de menú y cómo llegar |
| La parrilla | `#parrilla` | Relato de la casa + cortes destacados |
| Video | `#video` | Video del plato de la casa |
| Especialidades | — | Las tres preparaciones más pedidas |
| Menú | `#menu` | Carta completa en 4 pestañas |
| Galería | `#galeria` | Fotos del lugar, la parrilla y los platos (con lightbox) |
| Ubicación | `#ubicacion` | Dirección, WhatsApp, mapa y horarios |

## Carta

El menú está organizado en cuatro pestañas accesibles (patrón ARIA `tablist`):

1. **Comidas rápidas** — salchipapas, chuzos, hamburguesas, tenders, picada mixta
2. **Carnes al carbón** — res, cerdo, pechuga, chorizo casero, costillas BBQ, punta de anca, solomito, churrasco
3. **Mariscos** — solomito mar y tierra, langostinos, camarones
4. **Bebidas** — jugos naturales, limonadas, sodas saborizadas, gaseosas y cervezas

Los precios se expresan en pesos colombianos (COP), por ejemplo `$24.000`.
Sin JavaScript se muestran las cuatro categorías apiladas, así que ningún contenido queda oculto.

## Datos del negocio

- **Dirección:** Parque La Iguana, al frente de la Nueva EPS — Turbo, Antioquia, Colombia
- **WhatsApp / pedidos:** [+57 312 754 7360](https://wa.me/573127547360)
- **Facebook:** [Magna Parrillaycocina](https://www.facebook.com/people/Magna-Parrillaycocina/61596944337106/)

> Para cambiar el número de WhatsApp, busca `573127547360` en `index.html` (aparece en los
> enlaces `wa.me`) y en el bloque de datos estructurados JSON-LD.

## Detalles técnicos

- **Diseño oscuro con acentos dorados**, tipografías *Playfair Display* (serif) y *Jost* (sans) desde Google Fonts.
- **Progressive enhancement:** la clase `js` en `<html>` activa las animaciones de entrada;
  sin JavaScript todo el contenido se ve igual.
- **Accesibilidad:** navegación por teclado en las pestañas del menú (flechas, Inicio, Fin),
  `aria-selected`, `aria-controls`, foco visible y textos alternativos en todas las imágenes.
- **SEO:** metadatos Open Graph y Twitter Card, datos estructurados `schema.org/Restaurant`.
- **Mapa:** OpenStreetMap embebido, con filtro CSS para integrarse al tema oscuro.
- **Responsive:** probado en 1440 px y 390 px de ancho.

## Cómo verlo en local

```bash
python3 -m http.server 8090
# abrir http://localhost:8090
```

## Publicación

Al ser 100 % estático, sirve cualquier hosting: GitHub Pages, Netlify, Vercel, Cloudflare Pages
o un hosting tradicional subiendo los archivos por FTP.

Para GitHub Pages: **Settings → Pages → Source: Deploy from a branch → `main` / `/ (root)`**.
