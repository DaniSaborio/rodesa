# 🚀 Cómo Publicar tu Landing Page (DEPLOY)

Tu landing page está lista. Ahora vamos a publicarla en internet para que el mundo la vea.

## 🎯 Opción Recomendada: VERCEL (Gratis y Fácil)

Vercel es quien crea Next.js, así que es la opción perfecta.

### Paso a paso:

#### 1. Sube tu proyecto a GitHub
```bash
cd /home/sabo/GIT/rodesa
git add .
git commit -m "Landing page Rodesa lista"
git push origin main
```

#### 2. Ve a https://vercel.com
- Click en "Sign Up"
- Elige "Continue with GitHub"
- Autoriza Vercel

#### 3. Importa el proyecto
- Click en "New Project"
- Selecciona tu repo "rodesa"
- Click en "Import"

#### 4. Configura variables (opcional)
- Puedes dejar los valores por defecto
- Click en "Deploy"

#### 5. ¡Listo!
- Vercel generará una URL como: `https://rodesa.vercel.app`
- Tu sitio estará online en segundos

### Compra tu dominio propio

Una vez funcione en Vercel:

1. Ve a un registrador (GoDaddy, NameCheap, Registro.cr)
2. Busca tu dominio: `rodesa.cr` o `rodesatapiceria.com`
3. Compra el dominio
4. En Vercel: Settings → Domains
5. Agrega tu dominio personalizado

## Alternativa: NETLIFY (También Gratis)

### Pasos:
1. Ve a https://netlify.com
2. Click en "Sign up"
3. Conecta GitHub
4. Selecciona tu repo
5. Click en "Deploy site"

## Alternativa: Tu Hosting Actual

Si tienes hosting propio:

```bash
# Construir para producción
npm run build

# Copiar carpeta ".next" a tu servidor
# Copiar "public" a tu servidor
# Instalar dependencias en servidor
# Ejecutar: npm start
```

## 🔍 Después de Publicar

### 1. Google Search Console
- Ve a https://search.google.com/search-console
- Agrega tu sitio
- Envía el sitemap
- Espera a que Google lo indexe (1-7 días)

### 2. Google Business
- Ve a https://business.google.com
- Crea una cuenta de negocio para Rodesa
- Agrega tu ubicación: San Martín de Venecia
- Agrega fotos y reseñas

### 3. Verifica que funcione
- Abre tu dominio en móvil
- Prueba los botones de contacto
- Verifica que WhatsApp funcione
- Prueba el formulario

## 📊 Monitoreo

Una vez publicado, verifica:

- [ ] El sitio se carga rápido
- [ ] Se ve bien en móvil
- [ ] Los botones funcionan
- [ ] El formulario envía mensajes
- [ ] Google te indexó (en Search Console)

## 💰 Costos

- **Vercel:** GRATIS (si usas plan hobby)
- **Dominio:** $10-15 USD/año
- **Hosting:** GRATIS (incluido en Vercel)
- **Email:** GRATIS (usa Gmail o similar)

Total anual: Solo el dominio ~$12

## ⚡ Tips Importantes

✅ Revisa la URL es: `https://` (no `http://`)
✅ El sitio es HTTPS automáticamente
✅ No pagues por hosting innecesario
✅ Vercel es suficiente para un sitio pequeño
✅ Google prioriza sitios rápidos (Vercel es rápido)

## 🔄 Futuras Actualizaciones

Después de publicar, si quieres cambiar algo:

1. Edita los archivos localmente
2. `git add .`
3. `git commit -m "Descripción del cambio"`
4. `git push`
5. Vercel se actualiza automáticamente ✨

## 📱 Verificar en Móvil

Importante: Abre tu sitio en móvil y verifica:
- Texto legible
- Botones clickeables
- Imágenes cargan rápido
- Formulario funciona
- Contacto visible

## 🎉 ¡Listo!

Tu landing page estará online para que tus clientes potenciales te encuentren.

---

**Próximo paso:** Lee GUIA_PERSONALIZACION.md para completar todos los datos antes de publicar.
