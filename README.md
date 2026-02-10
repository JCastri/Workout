# 💪 Ejercicios - App de Entrenamiento por Intervalos

Progressive Web App (PWA) para control y programación de ejercicios con temporizador, vibraciones hápticas y soporte offline.

## ✨ Características

- ⏱️ **Temporizador preciso** para ejercicios y descansos
- 📊 **Seguimiento de repeticiones** con contador visual
- 📳 **Vibraciones hápticas** específicas:
  - 1 vibración de 0.5s al iniciar repetición
  - 2 vibraciones de 0.25s al finalizar ejercicio
  - 3 vibraciones de 0.5s al completar entrenamiento
- 🎨 **Diseño tipo Apple Fitness** minimalista y profesional
- 📱 **Instalable** en pantalla de inicio (iOS/Android)
- 🔄 **Funciona offline** gracias a Service Worker
- 🌓 **Dark mode** automático
- 🔋 **Wake Lock** para mantener pantalla encendida durante ejercicio
- 💾 **Persistencia** de configuración en localStorage

## 📱 Instalación en iPhone (SIN App Store)

### Opción 1: Desde Safari (Recomendado)

1. Abre Safari en tu iPhone
2. Navega a la URL donde está alojada la app (ver sección de Despliegue)
3. Toca el botón de **Compartir** (icono de cuadrado con flecha hacia arriba)
4. Desplázate y selecciona **"Agregar a pantalla de inicio"**
5. Opcionalmente, edita el nombre
6. Toca **"Agregar"**
7. ¡Listo! La app aparecerá en tu pantalla de inicio

### Opción 2: Código QR

Genera un código QR con la URL de tu app y escanéalo desde tu iPhone.

## 🚀 Despliegue (Sin servidor)

### Opción 1: GitHub Pages (GRATIS)

1. **Crear repositorio en GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/TU-USUARIO/workout-timer.git
   git push -u origin main
   ```

2. **Activar GitHub Pages**
   - Ve a Settings → Pages
   - Source: Deploy from branch
   - Branch: main → / (root)
   - Save

3. **Tu app estará disponible en:**
   ```
   https://TU-USUARIO.github.io/workout-timer/
   ```

### Opción 2: Netlify (GRATIS)

1. Visita [netlify.com](https://netlify.com)
2. Arrastra la carpeta `workout-timer` al área de drop
3. Tu app se desplegará automáticamente
4. Obtendrás una URL como: `https://random-name.netlify.app`

### Opción 3: Vercel (GRATIS)

1. Instala Vercel CLI:
   ```bash
   npm install -g vercel
   ```

2. Despliega:
   ```bash
   cd workout-timer
   vercel
   ```

3. Sigue las instrucciones en pantalla

### Opción 4: Cloudflare Pages (GRATIS)

1. Visita [pages.cloudflare.com](https://pages.cloudflare.com)
2. Conecta tu repositorio de GitHub
3. Deploy automático

### Opción 5: Servidor local (testing)

```bash
cd workout-timer

# Python 3
python3 -m http.server 8000

# Node.js (con npx)
npx http-server -p 8000

# PHP
php -S localhost:8000
```

Luego visita: `http://localhost:8000`

Para acceder desde tu iPhone en la misma red WiFi:
1. Encuentra la IP de tu computadora: `ifconfig` (Mac/Linux) o `ipconfig` (Windows)
2. En tu iPhone, abre Safari y visita: `http://TU-IP:8000`

## 📁 Estructura de Archivos

```
workout-timer/
├── index.html          # Estructura HTML principal
├── styles.css          # Estilos CSS (diseño Apple Fitness)
├── app.js             # Lógica JavaScript (timers, estado, vibraciones)
├── sw.js              # Service Worker (offline, cache)
├── manifest.json      # Configuración PWA
├── icon-192.png       # Icono 192x192
├── icon-512.png       # Icono 512x512
└── README.md          # Este archivo
```

## 🎯 Uso de la App

### Configuración Inicial

1. **Repeticiones totales**: Ajusta con los botones +/-
2. **Tiempo de ejercicio**: En segundos (10-300s)
3. **Tiempo de descanso**: En segundos (10-300s)

### Durante el Entrenamiento

1. **COMENZAR**: Inicia el entrenamiento
2. **PAUSAR**: Pausa el timer actual
3. **CONTINUAR**: Reanuda desde donde pausaste
4. **PARAR** (doble tap): Detiene completamente y resetea

### Indicadores Visuales

- **Tarjeta verde pulsante**: Ejercicio activo
- **Tarjeta naranja pulsante**: Descanso activo
- **Barra de progreso**: Muestra tiempo total completado
- **Contador**: Repetición actual / Total

## 🔧 Personalización

### Cambiar colores

Edita `styles.css`, variables CSS en `:root`:

```css
:root {
    --color-primary: #007AFF;
    --gradient-header: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    /* ... más variables */
}
```

### Ajustar vibraciones

Edita `app.js`, funciones de vibración:

```javascript
function vibrateStart() {
    navigator.vibrate(500); // Duración en ms
}
```

### Modificar rangos de tiempo

Edita `index.html`, atributos `min`/`max`:

```html
<input type="number" id="exerciseTimeInput" 
       value="45" min="10" max="300" step="5">
```

## 🐛 Solución de Problemas

### La app no se instala en iPhone

- Asegúrate de usar **Safari** (no Chrome)
- Verifica que el manifest.json esté cargando correctamente
- La URL debe ser HTTPS (excepto localhost)

### Las vibraciones no funcionan

- Las vibraciones requieren **interacción del usuario** primero
- Algunos navegadores bloquean vibraciones en segundo plano
- En iOS, las vibraciones pueden ser limitadas

### No funciona offline

- Verifica que el Service Worker se haya registrado
- Visita la app al menos una vez con conexión
- Revisa la consola del navegador: `Application → Service Workers`

### La pantalla se apaga durante el ejercicio

- Wake Lock API solo funciona en navegadores modernos
- En iOS Safari, puede requerir permisos adicionales
- Configura tu iPhone para no apagar pantalla automáticamente

## 🔒 HTTPS Gratis

Si despliegas en un servicio local o servidor propio sin HTTPS:

### Opción 1: ngrok (temporal)
```bash
ngrok http 8000
```
Te da una URL HTTPS temporal.

### Opción 2: Cloudflare Tunnel (gratis, permanente)
```bash
cloudflared tunnel --url http://localhost:8000
```

### Opción 3: Let's Encrypt (servidor propio)
```bash
certbot --nginx
```

## 💡 Tips

- **Guarda en favoritos** la URL de la app para acceso rápido
- **Modo No Molestar** para evitar interrupciones
- **Bloqueo de orientación** mantén el teléfono en vertical
- **Volumen alto** para escuchar las vibraciones mejor

## 📊 Compatibilidad

### Navegadores
- ✅ Safari (iOS 12+)
- ✅ Chrome (Android 5+)
- ✅ Edge (Windows/Mac)
- ✅ Firefox (Desktop/Mobile)
- ✅ Samsung Internet

### Características PWA
- ✅ Instalación en pantalla de inicio
- ✅ Modo standalone (fullscreen)
- ✅ Funcionalidad offline
- ✅ Vibración háptica
- ⚠️ Wake Lock (limitado en iOS)

## 🚀 Próximas Mejoras

Ideas para futuras versiones:

- [ ] Sonidos personalizables
- [ ] Historial de entrenamientos
- [ ] Gráficos de progreso
- [ ] Rutinas pre-configuradas
- [ ] Sincronización entre dispositivos
- [ ] Exportar datos a CSV/PDF
- [ ] Integración con Apple Health / Google Fit
- [ ] Widget para pantalla de inicio
- [ ] Múltiples temporizadores simultáneos

## 📄 Licencia

MIT License - Libre para usar, modificar y distribuir

## 🤝 Contribuciones

¡Las contribuciones son bienvenidas! Si encuentras bugs o tienes ideas:

1. Abre un Issue
2. Haz un Fork
3. Crea una rama: `git checkout -b feature/nueva-funcionalidad`
4. Commit: `git commit -m 'Agregar nueva funcionalidad'`
5. Push: `git push origin feature/nueva-funcionalidad`
6. Abre un Pull Request

## 📞 Soporte

Si tienes problemas o preguntas, abre un issue en GitHub.

---

**¡Disfruta tu entrenamiento! 💪🏋️‍♂️**
