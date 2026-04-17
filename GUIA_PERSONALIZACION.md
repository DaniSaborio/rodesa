# 📱 Rodesa - Guía de Personalización

¡Tu landing page está lista! Aquí te explicamos cómo personalizarla con tus datos.

## 🎯 Pasos Importantes para Completar

### 1. **Agregar tu Teléfono**
Abre `app/components/ContactCTA.tsx` y busca:
```
<a href="tel:+506"
```
Reemplaza `+506` con tu número de teléfono. Por ejemplo: `+50687654321`

### 2. **Agregar WhatsApp**
En el mismo archivo, busca:
```
<a href="https://wa.me/"
```
Completa con tu número: `https://wa.me/50687654321`

### 3. **Agregar Fotos a la Galería**
Ve a `app/components/Gallery.tsx`. Verás los placeholders con la clase `bg-gray-200`.

**Para agregar una imagen:**
```jsx
<div className="w-full h-64 bg-gray-200 flex items-center justify-center">
  {/* Reemplaza este div con una imagen */}
  <img 
    src="/trabajos/trabajo-1.jpg" 
    alt="Descripción del trabajo"
    className="w-full h-full object-cover"
  />
</div>
```

**Sube tus fotos aquí:** `public/trabajos/` (crea la carpeta si no existe)

### 4. **Agregar Descripción en Galería**
En cada card de la galería, reemplaza:
```jsx
<p className="text-sm text-gray-500">Descripción del trabajo</p>
```

### 5. **Personalizar Email (Footer)**
Abre `app/components/Footer.tsx` y reemplaza:
```
rodesa@email.com
```
Con tu email real.

### 6. **Personalizar Información de Contacto (Footer)**
También en Footer, actualiza:
- Teléfono
- WhatsApp
- Cualquier otro dato de contacto

## 🖼️ Mejores Prácticas para Fotos

✅ **Usa fotos de alta calidad** (al menos 600x400px)
✅ **Optimiza las imágenes** (usa herramientas como TinyPNG)
✅ **Muestra variedad** - Sillones, sillas, bancos, asientos de motos
✅ **Enfocate en detalles** - Muestra el acabado y costura
✅ **Agrega antes y después** - Impactante

## 🔍 Cómo Agregar Metadatos Mejorados

Abre `app/layout.tsx` y personaliza:

```typescript
export const metadata: Metadata = {
  title: "Rodesa - Tapicería en San Carlos, Costa Rica",
  description: "Servicios profesionales de tapizado de muebles...",
  // ... otros campos
};
```

## 📍 Google Maps

Tu ubicación aparece en el botón "Ver en Google Maps" del Hero. 

Para hacerlo más efectivo:
1. Asegúrate que **Rodesa aparezca en Google Maps**
2. Completa tu perfil de negocio
3. Agrega fotos
4. Recopila reseñas

## 🚀 Próximos Pasos

1. **Ejecuta el proyecto en local:**
   ```bash
   npm run dev
   ```
   Luego abre: `http://localhost:3000`

2. **Personaliza todo según las instrucciones de arriba**

3. **Prueba en mobile** - Tu sitio se ve en celulares

4. **Deploy:** 
   - Recomendamos Vercel (creador de Next.js)
   - También puedes usar Netlify, AWS, etc.

## 💡 Consejos SEO

- Tus **palabras clave:** "tapicería San Carlos", "tapizado muebles Alajuela", "asientos motos Costa Rica"
- El sitio ya está **optimizado para SEO** - respeta la estructura
- Agrega **fotos de calidad** - Google ama las imágenes
- **Actualiza el contenido** periódicamente

## 📞 ¿Necesitas Ayuda?

Si tienes dudas sobre:
- Cómo agregar imágenes
- Cambiar colores
- Agregar más secciones
- Deploy del sitio

¡Pregunta!

---

**¡Éxito con Rodesa! Tu mueble merece lo mejor.** 🪑✨
