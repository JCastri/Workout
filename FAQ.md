# ❓ Preguntas Frecuentes (FAQ)

## 📱 Instalación y Uso

### ¿Necesito pasar por la App Store?
**No.** Esta es una Progressive Web App (PWA) que se instala directamente desde Safari sin necesidad de App Store ni cuenta de desarrollador de Apple.

### ¿Funciona en Android?
**Sí.** Funciona en cualquier navegador moderno (Chrome, Firefox, Edge, Samsung Internet). En Android también puedes "Agregar a pantalla de inicio" desde Chrome.

### ¿Necesito internet para usar la app?
**Solo la primera vez.** Después de cargarla una vez, funciona completamente offline gracias al Service Worker.

### ¿La app consume datos móviles?
**Muy poco.** La primera carga es de ~25KB. Después funciona offline y no consume datos.

### ¿Puedo usar la app en iPad/tablet?
**Sí.** Funciona en cualquier dispositivo con navegador moderno. El diseño se adapta automáticamente.

---

## 💰 Costos y Hosting

### ¿Cuánto cuesta?
**Es completamente gratis.** Tanto la app como los servicios de hosting recomendados (GitHub Pages, Netlify, Vercel) son gratuitos.

### ¿Necesito pagar por hosting?
**No.** Los servicios gratuitos son más que suficientes:
- GitHub Pages: Gratis forever
- Netlify: 100GB/mes gratis
- Vercel: Gratis para proyectos personales
- Cloudflare Pages: Gratis ilimitado

### ¿Hay límites en la versión gratuita?
**No hay versión de pago.** Todo es gratuito y sin límites funcionales.

---

## 🔧 Funcionalidades

### ¿Cómo funcionan las vibraciones?
La app usa la Vibration API del navegador:
- **Inicio de repetición:** 1 vibración de 0.5 segundos
- **Fin de ejercicio:** 2 vibraciones de 0.25 segundos (con pausa de 0.25s)
- **Entrenamiento completo:** 3 vibraciones de 0.5 segundos (con pausas de 0.25s)

### ¿Puedo cambiar los tiempos predeterminados?
**Sí.** Puedes ajustar:
- Repeticiones totales: 1-50
- Tiempo de ejercicio: 10-300 segundos (pasos de 5s)
- Tiempo de descanso: 10-300 segundos (pasos de 5s)

### ¿Guarda mi configuración?
**Sí.** La configuración se guarda automáticamente en el navegador usando localStorage.

### ¿Funciona con la pantalla bloqueada?
**No completamente.** El timer continúa, pero las vibraciones y notificaciones visuales requieren que la app esté abierta. Esto es una limitación de iOS Safari.

### ¿Se apaga la pantalla durante el ejercicio?
**No debería.** La app usa Wake Lock API para mantener la pantalla encendida. En iOS puede tener limitaciones, así que configura "Bloqueo automático" en 5+ minutos.

### ¿Puedo usar la app con AirPods?
**Sí.** Las vibraciones son del teléfono, así que funcionan con o sin audífonos.

---

## 🔒 Privacidad y Seguridad

### ¿La app recopila mis datos?
**No.** Todo funciona localmente en tu dispositivo. No hay servidores, analytics ni tracking.

### ¿Necesito crear una cuenta?
**No.** La app no requiere registro ni login.

### ¿Mis datos se sincronizan entre dispositivos?
**No actualmente.** Cada dispositivo guarda su propia configuración localmente. Esta funcionalidad podría agregarse en el futuro.

### ¿Es segura la app?
**Sí.** El código es 100% abierto (puedes revisarlo). No hay conexiones a servidores externos ni código malicioso.

---

## 🛠️ Problemas Técnicos

### La app no se instala en mi iPhone
**Soluciones:**
1. **Usa Safari** (no Chrome, Firefox u otros navegadores)
2. Verifica que la URL sea **HTTPS** (con candado 🔒)
3. Asegúrate que iOS esté actualizado (iOS 12+)
4. Intenta en modo incógnito primero

### Las vibraciones no funcionan en iPhone
**Causas comunes:**
1. **Modo silencio activado** → Quítalo
2. **No hay interacción del usuario** → Toca "COMENZAR" primero
3. **Vibraciones deshabilitadas** → Settings → Sonidos y Hápticos → Habilitar vibraciones

### La app está lenta o se congela
**Soluciones:**
1. Cierra otras apps en background
2. Reinicia Safari (cierra y abre de nuevo)
3. Borra el caché: Safari → Historial → Borrar
4. Reinstala la app

### No aparece en mi pantalla de inicio después de instalar
**Soluciones:**
1. Espera 10-15 segundos y busca el icono
2. Desliza entre pantallas, puede estar en otra página
3. Usa la búsqueda de iOS (desliza hacia abajo) y busca "Ejercicios"
4. Intenta el proceso de instalación de nuevo

### El timer se detiene cuando bloqueo el iPhone
**Esto es normal en iOS.** PWAs no pueden correr en background cuando la pantalla está bloqueada. Solución: mantén la app abierta durante el entrenamiento.

### La pantalla se apaga durante el ejercicio
**Soluciones:**
1. Settings → Pantalla y brillo → Bloqueo automático → 5 minutos
2. Toca la pantalla ocasionalmente
3. Conecta el iPhone a cargador (no se apaga mientras carga)

---

## 📝 Personalización

### ¿Puedo cambiar los colores?
**Sí.** Edita el archivo `styles.css` y modifica las variables CSS en `:root`. Ejemplos:
```css
--color-primary: #FF0000; /* Rojo en lugar de azul */
--gradient-header: linear-gradient(135deg, #FF6B6B 0%, #FF8E53 100%);
```

### ¿Puedo agregar sonidos en lugar de vibraciones?
**Sí.** Necesitarías:
1. Agregar archivos de audio (.mp3)
2. Modificar `app.js` para reproducir sonidos
3. Usar la Web Audio API

### ¿Puedo cambiar el icono de la app?
**Sí.** Reemplaza `icon-192.png` y `icon-512.png` con tus propios iconos (mantén los nombres y tamaños).

### ¿Puedo traducir la app a otro idioma?
**Sí.** Edita `index.html` y cambia los textos. Todo está en español actualmente.

---

## 🚀 Despliegue y Actualización

### ¿Cómo actualizo la app después de hacer cambios?
**Depende del hosting:**

**GitHub Pages:**
1. Sube los archivos modificados a tu repositorio
2. Espera 1-2 minutos
3. Borra el caché de Safari
4. Recarga la app

**Netlify:**
1. Arrastra la carpeta actualizada a Netlify Drop
2. Se actualizará automáticamente
3. Borra el caché y recarga

### ¿Puedo usar mi propio dominio?
**Sí.** Servicios gratuitos permiten dominios custom:
- Netlify: Gratis con tu dominio
- GitHub Pages: Gratis con dominio custom
- Vercel: Gratis con dominio custom

Necesitas un dominio (comprar en Namecheap, GoDaddy, etc. ~$10/año).

### ¿Cómo comparto la app con amigos?
**Opciones:**
1. **Link directo:** Envía la URL por WhatsApp/email
2. **Código QR:** Genera uno en https://www.qr-code-generator.com/
3. **Explicación:** "Abre el link en Safari y agrégala a tu pantalla de inicio"

### ¿Puedo monetizar la app?
**Técnicamente sí,** pero necesitarías:
- Agregar anuncios (Google AdSense, etc.)
- Sistema de pagos (Stripe, PayPal)
- Desplegar en servidor propio

No es recomendable para una app de ejercicios simple.

---

## 🔄 Comparación con Apps Nativas

### ¿Es tan buena como una app nativa?
**Casi.** Ventajas de PWA:
- ✅ No necesita App Store
- ✅ Instalación instantánea
- ✅ Funciona offline
- ✅ Actualizaciones automáticas
- ✅ Funciona en cualquier plataforma

**Limitaciones vs. nativa:**
- ❌ No corre en background (timer se pausa si bloqueas el teléfono)
- ❌ Vibraciones pueden ser limitadas en iOS
- ❌ No acceso a HealthKit/Apple Health directamente
- ❌ No notificaciones push nativas

### ¿Por qué no hacer una app nativa?
**Razones:**
- Requiere cuenta de desarrollador de Apple ($99/año)
- Proceso de aprobación de App Store (1-2 semanas)
- Necesitas Mac y Xcode para compilar
- Más complejo de mantener y actualizar

Para un temporizador de ejercicios, una PWA es perfecta.

---

## 💡 Tips y Trucos

### Mejor configuración de iPhone para entrenar
```
1. Modo No Molestar: Activado
2. Bloqueo automático: 5 minutos
3. Brillo: 70-80%
4. Volumen: Medio (para sentir vibraciones)
5. Modo silencio: Desactivado
```

### Guardar batería durante entrenamientos largos
1. Baja el brillo al 50%
2. Activa modo bajo consumo
3. Cierra apps en background
4. Pon el teléfono boca abajo (pantalla más oscura)

### Usar la app en Apple Watch (indirectamente)
Aunque no hay app nativa para Watch, puedes:
1. Usar "Recordatorios" con los tiempos
2. O programar un temporizador manual en el Watch
3. Usar tu iPhone cerca para las vibraciones

---

## 🤝 Contribuir y Reportar Bugs

### Encontré un bug, ¿qué hago?
1. Abre un Issue en GitHub (si la app está en GitHub)
2. Describe el problema:
   - Dispositivo (iPhone 12, Android, etc.)
   - Navegador y versión
   - Pasos para reproducir
   - Screenshots si es posible

### Quiero agregar una funcionalidad
1. Fork el repositorio en GitHub
2. Haz los cambios
3. Crea un Pull Request
4. O simplemente sugiere la idea en un Issue

### ¿Dónde está el código fuente?
Si la app está en GitHub, el código es público y puedes:
- Ver todos los archivos
- Copiar y modificar para uso personal
- Contribuir mejoras

---

## 📚 Recursos Adicionales

### Aprender más sobre PWAs
- [web.dev/progressive-web-apps/](https://web.dev/progressive-web-apps/)
- [MDN Web Docs - PWA](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps)

### Documentación relacionada
- `README.md` - Documentación técnica completa
- `DEPLOY.md` - Guía de despliegue paso a paso
- `INSTALL-GUIDE.md` - Guía visual de instalación

### Inspiración para personalización
- [Apple Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines/)
- [Material Design](https://material.io/design)

---

## 🎯 Casos de Uso

### ¿Para qué tipo de entrenamientos sirve?
- ✅ HIIT (High Intensity Interval Training)
- ✅ Tabata
- ✅ Circuit training
- ✅ Cardio por intervalos
- ✅ Entrenamiento con pesas (series y descansos)
- ✅ Stretching programado
- ✅ Cualquier ejercicio con tiempos fijos

### ¿Puedo usarla para otras cosas?
**Sí.** Funciona para cualquier actividad con intervalos:
- 🍳 Cocina (timer para recetas)
- 📖 Técnica Pomodoro (estudio)
- 🧘 Meditación guiada
- 🎨 Sesiones creativas con descansos
- 💼 Presentaciones cronometradas

---

**¿Más preguntas? Abre un Issue en GitHub o revisa la documentación técnica.**
