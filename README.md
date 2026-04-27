# Estudio Verbena · Demo del Plan Comercial

Demo de página web para mostrar el Plan Comercial (700 Bs) a clientes potenciales. Tema asignado: **salón boutique de belleza** ubicado ficticiamente en Sopocachi, La Paz.

## Stack
HTML + CSS + JavaScript vanilla. Sin frameworks, sin build, sin dependencias instalables. Listo para servir como sitio estático.

## Estructura

```
verbena/
├── index.html      ← Estructura y contenido
├── styles.css      ← Sistema de diseño + responsive
├── script.js       ← Interactividad (menú, lightbox, formulario, etc.)
└── README.md       ← Este archivo
```

## Cómo subirlo a Vercel

### Opción A — Drag & drop (lo más rápido)
1. Entra a https://vercel.com/new
2. Arrastra la carpeta `verbena/` completa al área de upload
3. Vercel detecta que es estático y publica en ~30 segundos
4. Te da una URL tipo `https://verbena-xyz.vercel.app`

### Opción B — Vía GitHub (recomendado para demos que vas a iterar)
```bash
cd verbena
git init
git add .
git commit -m "Demo inicial Estudio Verbena"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/verbena-demo.git
git push -u origin main
```
Luego en Vercel: `New Project → Import Git Repository → Deploy`. Cada `git push` redeploya automáticamente.

## Qué hay que cambiar antes de mostrarle al cliente

Si vas a usar este demo como base para un cliente real, edita estos puntos en `index.html`:

1. **Número de WhatsApp** — buscar y reemplazar `59171234567` por el número real (sin `+`, sin espacios). También está al inicio de `script.js` en la constante `WHATSAPP_NUMBER`.
2. **Dirección física** — sección de contacto, busca "Calle Sagárnaga 234".
3. **Horarios** — sección "Horarios" en contacto y footer.
4. **Email y teléfono** — busca `hola@estudioverbena.com` y `+591 7123 4567`.
5. **URLs de redes sociales** — los `href="#"` en la sección "Síguenos".
6. **Iframe del mapa** — el actual usa OpenStreetMap apuntando a Sopocachi. Para reemplazar por Google Maps real:
   - Ir a Google Maps, buscar la dirección, `Compartir → Insertar mapa → Copiar HTML`
   - Reemplazar el `<iframe src="https://www.openstreetmap.org/..."` por el de Google.
7. **Open Graph** — los `<meta property="og:..."` en el `<head>`. Importante para que el link se vea bonito al compartir por WhatsApp.
8. **Imágenes** — actualmente vienen de Unsplash. Reemplazar por fotos reales del cliente cuando las tenga (atributos `src` en cada `<img>`). Si una imagen no carga por cualquier motivo, el sitio muestra automáticamente un degradado en la paleta del tema, así que nunca aparece "rota".

## Cómo cambiar la paleta para otro cliente (otro rubro)

Toda la identidad visual está en variables CSS al inicio de `styles.css`:

```css
:root {
  --cream: #F7EDE4;          /* Fondo principal */
  --cream-deep: #EFE3D5;     /* Fondo secundario */
  --terracotta: #C26B4F;     /* CTA, acento principal */
  --sage: #7A8471;           /* Acento secundario */
  --charcoal: #2A2725;       /* Texto principal */
  ...
}
```

Cambiar esos 5–6 valores, ajustar tipografías en el `<link>` de Google Fonts del HTML, y tienes un sitio completamente diferente con la misma estructura y funcionalidad. Tiempo estimado para un nuevo branding: **15–20 minutos**.

## Lo que está incluido (cobertura del Plan Comercial)

- ✅ Página principal con hero asimétrico + meta-stats
- ✅ Información clave: horarios, servicios y precios detallados
- ✅ Botón directo a WhatsApp (en navegación, hero, formulario y floating)
- ✅ Ubicación con mapa embebido + link "Cómo llegar"
- ✅ Secciones ordenadas: Inicio, Nosotros, Servicios, Galería, Contacto
- ✅ Formulario funcional (validado en JS) que abre WhatsApp con los datos pre-llenados
- ✅ Galería de 7 imágenes con lightbox al hacer clic
- ✅ Conexión con Instagram, Facebook, TikTok y WhatsApp
- ✅ Sección de testimonios (no estaba en el plan original, agregada para reforzar conversión)
- ✅ Footer completo con horarios, dirección y enlaces rápidos
- ✅ Menú móvil con hamburguesa funcional
- ✅ Reveal-on-scroll, scroll progress bar y micro-interacciones
- ✅ SEO básico: meta description, Open Graph para WhatsApp, favicon SVG
- ✅ Accesibilidad: HTML semántico, alt en imágenes, aria-labels, navegación por teclado
- ✅ 100% responsive (mobile-first)

## Notas técnicas

- El formulario **no envía emails** — abre WhatsApp con los datos formateados. Esto es intencional para el demo (no requiere backend). Si el cliente quiere recibir emails reales, se puede integrar Formspree, Web3Forms o un backend en ~30 minutos.
- El mapa actual usa OpenStreetMap (gratis, sin API key). Google Maps requiere API key para producción.
- Las fuentes (DM Serif Display + DM Sans) se cargan desde Google Fonts. Para mejor performance offline, se podrían self-hostear.
- No se usa `localStorage` ni cookies — el sitio es 100% sin tracking.
