# 🚀 Guía Rápida de Despliegue

## Opción más fácil: GitHub Pages (5 minutos)

### 1. Crear cuenta en GitHub (si no tienes)
Visita: https://github.com/join

### 2. Crear nuevo repositorio
1. Click en "+" → "New repository"
2. Nombre: `workout-timer` (o el que quieras)
3. Público o Privado (ambos funcionan)
4. NO agregues README, .gitignore o licencia
5. Click "Create repository"

### 3. Subir archivos desde tu computadora

**Opción A: Sin línea de comandos (más fácil)**
1. En la página del repositorio, click "uploading an existing file"
2. Arrastra TODOS los archivos de la carpeta `workout-timer`
3. Scroll hasta abajo, click "Commit changes"

**Opción B: Con línea de comandos (si sabes usar terminal)**
```bash
cd workout-timer
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/workout-timer.git
git push -u origin main
```

### 4. Activar GitHub Pages
1. Ve a tu repositorio en GitHub
2. Click en "Settings" (arriba a la derecha)
3. Click en "Pages" (menú izquierdo)
4. En "Source", selecciona "main" branch
5. Deja "/ (root)" seleccionado
6. Click "Save"
7. ¡Espera 1-2 minutos!

### 5. Tu app está lista
Tu URL será: `https://TU-USUARIO.github.io/workout-timer/`

**Ejemplo:** Si tu usuario es "juan123", será:
`https://juan123.github.io/workout-timer/`

---

## Opción más rápida: Netlify Drop (2 minutos)

### 1. Visita Netlify Drop
https://app.netlify.com/drop

### 2. Arrastra la carpeta
1. Abre la carpeta `workout-timer` en tu explorador de archivos
2. Arrastra TODA la carpeta al área gris de Netlify
3. ¡Listo! Obtendrás una URL al instante

Tu URL será algo como: `https://random-name-123.netlify.app`

**Ventajas:**
- No necesitas cuenta
- HTTPS automático
- URL personalizable (con cuenta gratuita)

---

## Instalar en iPhone

### Una vez desplegada:

1. **Abre Safari** en tu iPhone (NO Chrome)
2. **Navega a tu URL** (la que obtuviste arriba)
3. **Toca el botón Compartir** (cuadrado con flecha ↑)
4. **Scroll abajo** hasta ver "Agregar a pantalla de inicio"
5. **Toca "Agregar a pantalla de inicio"**
6. **Opcional:** Cambia el nombre
7. **Toca "Agregar"**

¡Listo! Ahora tienes un icono en tu iPhone que abre la app como si fuera nativa.

---

## Compartir con amigos

Simplemente comparte tu URL:
- Por WhatsApp
- Por email
- Código QR: https://www.qr-code-generator.com/

Ellos pueden:
1. Abrir el link
2. Agregar a pantalla de inicio
3. ¡Usar la app!

---

## Actualizar la app

### GitHub Pages:
1. Ve a tu repositorio
2. Click en el archivo que quieres editar
3. Click en el lápiz (edit)
4. Haz cambios
5. Scroll abajo, "Commit changes"
6. Espera 1-2 minutos para que se actualice

### Netlify Drop:
1. Haz cambios en tus archivos locales
2. Arrastra la carpeta de nuevo a Netlify
3. Se actualizará automáticamente

---

## Solución de problemas

### "La página no carga"
- Espera 2-3 minutos después de desplegar
- Verifica la URL (copia y pega exacta)
- Intenta en modo incógnito

### "No se puede agregar a pantalla de inicio"
- **DEBES** usar Safari en iPhone (no Chrome/Firefox)
- Verifica que estés en `https://` (no `http://`)
- Intenta cerrar y abrir Safari de nuevo

### "Las vibraciones no funcionan"
- Asegúrate que el iPhone no esté en modo silencio
- Da permiso cuando Safari lo pida
- Prueba tocar COMENZAR primero

---

## ¿Necesitas ayuda?

1. **Lee el README.md completo** para más detalles
2. **Revisa la consola** del navegador (F12 → Console)
3. **Pregunta en GitHub** creando un Issue

---

**¡Eso es todo! Ahora tienes tu app de ejercicios funcionando sin App Store ni cuenta de desarrollador. 🎉**
