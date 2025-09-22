# PWA Demo - Aplicación Web Progresiva

Una aplicación web progresiva de ejemplo que demuestra las características principales de las PWAs modernas.

## 🌟 Características

- **Progressive Web App**: Aplicación instalable con capacidades offline
- **Canvas Interactivo**: Funcionalidad de dibujo con soporte táctil y mouse
- **Gráficos Dinámicos**: Generación de gráficos usando QuickChart API
- **Service Worker**: Interceptación personalizada de requests y gestión de recursos
- **Diseño Responsivo**: Enfoque mobile-first con soporte táctil

## 🚀 Demo en Vivo

Visita la aplicación en: [https://sanbenito12.github.io/mipwa2/](https://sanbenito12.github.io/mipwa2/)

## 🛠️ Tecnologías Utilizadas

- **HTML5**: Markup semántico con meta tags PWA
- **JavaScript Vanilla**: ES5+ JavaScript puro, sin frameworks
- **CSS3**: Layouts Flexbox, diseño responsivo
- **Service Workers**: Manejo personalizado de eventos fetch
- **Canvas API**: Contexto de dibujo 2D para gráficos interactivos
- **Web App Manifest**: Configuración PWA

## 📱 Instalación como PWA

1. Abre la aplicación en tu navegador
2. Busca el ícono de "Instalar" en la barra de direcciones
3. Sigue las instrucciones para instalar en tu dispositivo
4. ¡Disfruta de la experiencia nativa!

## 🔧 Desarrollo Local

Para ejecutar localmente:

```bash
# Clonar el repositorio
git clone https://github.com/SanBenito12/mipwa2.git
cd mipwa2

# Servir con cualquier servidor estático
python -m http.server 8000
# o
npx serve .

# Abrir en el navegador
# http://localhost:8000
```

## 📂 Estructura del Proyecto

```
/
├── index.html          # Punto de entrada principal
├── manifest.json       # Configuración PWA
├── sw.js              # Service worker para funcionalidad offline
├── lib1.js            # Utilidades QuickChart
├── lib2.js            # Utilidades Canvas
├── iconos/            # Iconos PWA
│   ├── homescreen144.png
│   └── homescreen192.png
├── hola.png           # Imagen principal del pingüino
├── unicorn.png        # Imagen de redirección del service worker
└── utp.png           # Imagen de redirección del service worker
```

## 🎯 Funcionalidades

### Canvas de Dibujo
- Soporte para mouse y eventos táctiles
- Dibujo fluido con líneas suaves
- Interfaz intuitiva

### Gráficos QuickChart
- Generación dinámica de gráficos
- Integración con API externa
- Visualización de datos interactiva

### Service Worker
- Cache de recursos estáticos
- Funcionalidad offline
- Estrategia cache-first para recursos de la app

## 🌐 Compatibilidad

- Chrome/Chromium (recomendado)
- Firefox
- Safari
- Edge
- Dispositivos móviles iOS/Android

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.