# Carpeta de Trabajos - Rodesa

Coloca aquí las fotos de tus trabajos de tapicería.

## 📸 Pasos para Agregar Fotos

### 1. Sube tus imágenes aquí
Copia las fotos en esta carpeta:
```
public/trabajos/
├── trabajo-1.jpg
├── trabajo-2.jpg
├── trabajo-3.jpg
└── etc...
```

### 2. Edita la Galería
Abre `app/components/Gallery.tsx` y reemplaza los placeholders:

**De esto:**
```jsx
<div className="w-full h-64 bg-gray-200 flex items-center justify-center">
  <div className="text-center">
    <p className="text-gray-400 text-lg font-semibold">📸 Espacio para foto</p>
  </div>
</div>
```

**A esto:**
```jsx
<img 
  src="/trabajos/trabajo-1.jpg" 
  alt="Sillón tapizado en color beige"
  className="w-full h-64 object-cover rounded-t-lg"
/>
```

### 3. Agrega descripción
```jsx
<div className="p-4">
  <h3 className="text-lg font-semibold text-gray-700">Sillón Beige</h3>
  <p className="text-sm text-gray-500">Tapizado profesional con tela de calidad</p>
</div>
```

## 📷 Recomendaciones

✅ **Formato:** JPG o PNG
✅ **Tamaño:** 600x400px mínimo (mejor 800x600px)
✅ **Optimización:** Usa TinyPNG.com o similar
✅ **Cantidad:** Mínimo 3-4 fotos, máximo 6
✅ **Contenido:**
   - Diferentes ángulos
   - Variedad de colores
   - Variedad de productos
   - Antes y después (si es posible)

## 🎯 Ejemplo Completo

```jsx
<div className="border-2 border-dashed border-gray-300 hover:border-amber-500 transition-colors rounded-lg overflow-hidden">
  <img 
    src="/trabajos/sillon-rojo.jpg" 
    alt="Sillón rojo estilo moderno"
    className="w-full h-64 object-cover"
  />
  <div className="p-4">
    <h3 className="text-lg font-semibold text-gray-700">Sillón Rojo</h3>
    <p className="text-sm text-gray-500">Estilo moderno con acabado profesional</p>
  </div>
</div>
```

## 💡 Tips

- Haz que las primeras 3 fotos sean las mejores (las más visitadas)
- Las fotos con personas usando los muebles convierten mejor
- Buena iluminación es fundamental
- Muestra detalles: costuras, telas, acabados

---

¡Tus fotos son tu mejor publicidad! Invierte tiempo en capturar trabajos de calidad. 📸✨
