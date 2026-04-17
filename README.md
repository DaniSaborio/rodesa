# 🪑 Rodesa - Landing Page Profesional

Landing page moderna para **Rodesa**, empresa de tapicería en San Carlos, Alajuela, Costa Rica.

## ✨ Características

✅ **Landing Page Completa** - Todo en una página
✅ **Optimizado SEO** - Posicionamiento en Google
✅ **Galería de Trabajos** - Muestra tus proyectos
✅ **Contacto Directo** - Teléfono, WhatsApp, Formulario
✅ **Responsive** - Se ve perfectamente en móviles
✅ **Rápido** - Construcción con Next.js 16
✅ **Modern UI** - Diseño profesional con Tailwind CSS

## 📊 Estructura de la Landing Page

```
Header (Navbar)
   ↓
Hero - Slogan Principal
   ↓
Servicios - Lo que ofrecemos
   ↓
Galería - Trabajos realizados
   ↓
Contacto - CTA + Formulario
   ↓
Footer - Información y enlaces
```

## 🚀 Comenzar (Desarrollo Local)

### 1. Instalar dependencias
```bash
npm install
```

### 2. Ejecutar en local
```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) y verás tu landing page.

### 3. Personalizar
Abre `GUIA_PERSONALIZACION.md` para instrucciones completas.

## 📝 Archivos Importantes

```
app/
  ├── components/
  │   ├── Header.tsx      - Navegación
  │   ├── Hero.tsx        - Sección principal
  │   ├── Services.tsx    - Servicios
  │   ├── Gallery.tsx     - Galería de trabajos
  │   ├── ContactCTA.tsx  - Contacto y CTA
  │   └── Footer.tsx      - Pie de página
  ├── lib/
  │   └── config.ts       - Configuración central
  ├── layout.tsx          - Layout global
  ├── page.tsx            - Página principal
  ├── robots.ts           - robots.txt
  └── sitemap.ts          - sitemap.xml
public/
  └── trabajos/           - Carpeta para tus fotos
```

## 🎨 Personalización Rápida

### Cambiar Teléfono
Abre `app/components/ContactCTA.tsx` y busca `tel:+506`

### Agregar Fotos
1. Crea carpeta `public/trabajos/`
2. Sube tus fotos
3. Edita `app/components/Gallery.tsx`

### Cambiar Colores
Los colores usan Tailwind. Busca `amber-600` (naranja) en los componentes.

## 🔍 SEO Optimizado

- ✓ Metadata completa
- ✓ Open Graph (redes sociales)
- ✓ JSON-LD Schema (Local Business)
- ✓ robots.txt
- ✓ sitemap.xml
- ✓ Estructura semántica

## 📱 Responsive Design

La página se ve perfectamente en:
- 📱 Móviles (320px+)
- 💻 Tablets (768px+)
- 🖥️ Escritorios (1024px+)

## 🔗 Contacto en Múltiples Canales

- **Llamada directa** - Botón para llamar por teléfono
- **WhatsApp** - Contacto por mensaje
- **Formulario** - Obtén consultas por email
- **Google Maps** - Ubicación exacta

## 🚀 Deploy

### Opción 1: Vercel (Recomendado)
```bash
npm install -g vercel
vercel
```

### Opción 2: Netlify
Conecta tu GitHub repo a Netlify

### Opción 3: Otros hosts
```bash
npm run build
npm start
```

## 📚 Documentación Completa

Lee `GUIA_PERSONALIZACION.md` para:
- Agregar tu teléfono
- Subir fotos
- Personalizar textos
- Consejos SEO
- Mucho más

## 🛠️ Stack Tecnológico

- **Next.js 16** - Framework React
- **React 19** - UI Library
- **Tailwind CSS 4** - Estilos
- **TypeScript** - Type Safety

## 📊 Performance

- ⚡ LCP < 2.5s
- ✓ CLS < 0.1
- 🚀 Core Web Vitals Optimizados

## 📝 Cambios Principales

El proyecto incluye:
- Landing page completa
- Componentes reutilizables
- Configuración centralizada
- SEO optimizado
- Formulario de contacto

## 💡 Tips

1. **Usa fotos de calidad** - El visual es importante en tapicería
2. **Actualiza regularmente** - Agrega nuevos trabajos
3. **Responde contactos rápido** - La velocidad vende
4. **Google Maps** - Asegúrate estar listado correctamente

## 🆘 Soporte

Si necesitas ayuda:
1. Lee `GUIA_PERSONALIZACION.md`
2. Revisa el código con comentarios
3. Consulta la documentación de Next.js

## 📄 Licencia

Este proyecto es tuyo. Úsalo como quieras.

---

**¡Éxito con Rodesa! Tu mueble merece lo mejor.** 🪑✨
