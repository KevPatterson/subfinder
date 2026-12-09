<div align="center">

# 🎬 SubFinder

[![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Supabase](https://img.shields.io/badge/Supabase-Backend%20as%20a%20Service-3FCF8E?style=for-the-badge&logo=supabase&logoColor=white)](https://supabase.com/)

**Busca y organiza subtítulos en varios idiomas mediante distintas fuentes, con favoritos e historial de consultas.**

</div>

> **⚠️ Proyecto en Desarrollo**  
> Este proyecto está actualmente en fase de desarrollo activo. Puede contener errores, funcionalidades incompletas o comportamientos inesperados. Úsalo bajo tu propio riesgo y siéntete libre de reportar cualquier problema que encuentres.

Aplicación web moderna para búsqueda y descarga de subtítulos en múltiples idiomas. SubFinder integra varias fuentes de subtítulos (OpenSubtitles, Subdl, Subdivx, y más) en una interfaz elegante y fácil de usar.

![Estado del Proyecto](https://img.shields.io/badge/estado-en%20desarrollo-yellow)
![Licencia](https://img.shields.io/badge/licencia-MIT-blue)

## ✨ Características principales

- 🔍 **Búsqueda multi-fuente** - Busca simultáneamente en OpenSubtitles, Subdl, Subdivx y otros sitios
- 🌐 **Soporte multiidioma** - Español, inglés, francés, portugués, alemán, italiano y más
- 💾 **Sistema de favoritos** - Guarda tus subtítulos preferidos para acceso rápido
- 📜 **Historial de búsquedas** - Accede fácilmente a tus búsquedas anteriores
- 🔐 **Autenticación segura** - Sistema de login/registro con Supabase
- 🎨 **Interfaz moderna** - Diseño oscuro cinematográfico con animaciones fluidas
- ⚡ **Rendimiento optimizado** - Búsquedas rápidas con deduplicación inteligente
- 📱 **Diseño responsive** - Funciona perfectamente en móviles, tablets y escritorio

## 🚀 Demo

[Ver demo en vivo](#) _(próximamente)_

## 📋 Requisitos previos

Antes de comenzar, asegúrate de tener instalado:

- **Node.js** 18 o superior (Vite 5) ([Descargar](https://nodejs.org/))
- **npm** o **yarn** (incluido con Node.js)
- **Cuenta en Supabase** ([Crear cuenta gratuita](https://supabase.com/))
- **API Keys** (opcional pero recomendado):
  - [OpenSubtitles API Key](https://www.opensubtitles.com/en/consumers) (gratuita)
  - [Subdl API Key](https://subdl.com/panel/api) (gratuita)

## 🛠️ Instalación

### 1. Clonar el repositorio

```bash
git clone https://github.com/KevPatterson/subfinder.git
cd subfinder
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar variables de entorno

Copia el archivo `.env.example` como `.env.local` y completa los valores:

```bash
cp .env.example .env.local
```

```env
# Supabase (valores públicos; protege las tablas mediante RLS)
VITE_SUPABASE_URL=tu_url_de_supabase
VITE_SUPABASE_ANON_KEY=tu_clave_anonima_de_supabase

# APIs de subtítulos (Opcional - mejora los resultados)
OPENSUBTITLES_API_KEY=tu_api_key_de_opensubtitles
SUBDL_API_KEY=tu_api_key_de_subdl

# Subdivx API (Opcional - requiere cuenta en Subdivx)
SUBDIVX_USER=tu_usuario_de_subdivx
SUBDIVX_PASS=tu_contraseña_de_subdivx
SUBDIVX_API_KEY=tu_clave_de_api_de_subdivx
```

> **Seguridad de credenciales:** únicamente VITE_SUPABASE_URL y VITE_SUPABASE_ANON_KEY se usan desde el navegador; la anon key es pública y debe acompañarse de políticas RLS correctas. Las claves OPENSUBTITLES_API_KEY, SUBDL_API_KEY y SUBDIVX_API_KEY se leen solo en las funciones serverless. La clave de Subdivx que se encontraba incrustada en una versión anterior se retiró del código actual: rótala en el proveedor y actualiza la variable del entorno de Vercel. La eliminación en un commit nuevo no borra los valores de commits anteriores.

### 4. Configurar Supabase

Ejecuta las migraciones de base de datos en tu proyecto de Supabase:

```bash
# Opción 1: Usando Supabase CLI
supabase db push

# Opción 2: Copiar y ejecutar manualmente en el SQL Editor de Supabase
# Los archivos están en: supabase/migrations/
```

### 5. Iniciar el servidor de desarrollo

```bash
npm start
```

Para probar las rutas API serverless localmente, utiliza Vercel CLI después de configurar el proyecto:

```bash
npm install -g vercel
vercel dev
```

La aplicación Vite se sirve en el puerto 4028. El modo `npm start` inicia únicamente la interfaz; las funciones `/api/*` requieren Vercel Dev o un despliegue en Vercel.

## 📁 Estructura del proyecto

```
subfinder/
├── api/                          # Serverless functions
│   ├── scrape.js                 # Web scraping para sitios sin API
│   └── subtitle-provider.js      # Proxy seguro de OpenSubtitles y Subdl
├── public/                       # Archivos estáticos
│   ├── assets/                   # Imágenes y recursos
│   ├── favicon.ico
│   ├── manifest.json
│   └── robots.txt
├── src/
│   ├── components/               # Componentes reutilizables
│   │   ├── ui/                   # Componentes de UI base
│   │   │   ├── AuthenticatedHeader.jsx
│   │   │   ├── Button.jsx
│   │   │   ├── Checkbox.jsx
│   │   │   ├── Input.jsx
│   │   │   ├── Select.jsx
│   │   │   ├── MainNavigation.jsx
│   │   │   └── MobileMenu.jsx
│   │   ├── AppIcon.jsx
│   │   ├── AppImage.jsx
│   │   ├── ErrorBoundary.jsx
│   │   └── ScrollToTop.jsx
│   ├── contexts/                 # React Context providers
│   │   └── AuthContext.jsx       # Contexto de autenticación
│   ├── lib/                      # Configuraciones de librerías
│   │   └── supabase.js           # Cliente de Supabase
│   ├── pages/                    # Páginas de la aplicación
│   │   ├── favorites/            # Página de favoritos
│   │   ├── history/              # Página de historial
│   │   ├── home/                 # Página principal
│   │   ├── login/                # Página de login/registro
│   │   ├── results/              # Página de resultados
│   │   └── NotFound.jsx          # Página 404
│   ├── services/                 # Servicios de API
│   │   ├── favoritesService.js   # CRUD de favoritos
│   │   └── subtitleSearchService.js  # Búsqueda de subtítulos
│   ├── styles/                   # Estilos globales
│   │   ├── index.css
│   │   └── tailwind.css          # Configuración de Tailwind
│   ├── utils/                    # Utilidades
│   │   └── cn.js                 # Utilidad para clases CSS
│   ├── App.jsx                   # Componente raíz
│   ├── Routes.jsx                # Configuración de rutas
│   └── index.jsx                 # Punto de entrada
├── supabase/                     # Configuración de Supabase
│   └── migrations/               # Migraciones de base de datos
│       ├── 20260306000001_create_favorites.sql
│       └── 20260306000002_create_search_history.sql
├── .env                          # Variables de entorno (no incluido en git)
├── .gitignore
├── index.html                    # HTML principal
├── package.json                  # Dependencias y scripts
├── postcss.config.js             # Configuración de PostCSS
├── tailwind.config.js            # Configuración de Tailwind CSS
├── vercel.json                   # Configuración de Vercel
└── vite.config.mjs               # Configuración de Vite
```

## 🎯 Uso

### Búsqueda básica

1. Ingresa el nombre de una película o serie en la barra de búsqueda
2. Selecciona el idioma deseado
3. Presiona Enter o haz clic en el botón de búsqueda
4. Explora los resultados de múltiples fuentes

### Gestión de favoritos

- **Guardar favorito**: Haz clic en el ícono de corazón en cualquier resultado
- **Ver favoritos**: Accede a la página de Favoritos desde el menú
- **Eliminar favorito**: Haz clic nuevamente en el corazón o usa el botón de eliminar

### Historial de búsquedas

- El historial se guarda automáticamente cuando estás autenticado
- Accede desde la página de Historial
- Haz clic en cualquier búsqueda anterior para repetirla

## 🧩 Tecnologías utilizadas

### Frontend
- **React 18** - Librería de UI
- **React Router v6** - Enrutamiento
- **Vite** - Build tool y dev server
- **Tailwind CSS** - Framework CSS utility-first
- **Lucide React** - Iconos
- **Framer Motion** - Animaciones

### Backend & Servicios
- **Supabase** - Backend as a Service (autenticación, base de datos)
- **Vercel** - Hosting y serverless functions
- **OpenSubtitles API** - Fuente de subtítulos
- **Subdl API** - Fuente de subtítulos
- **Web Scraping** - Para sitios sin API oficial

### Herramientas de desarrollo
- **ESLint** - Linting
- **PostCSS** - Procesamiento de CSS
- **Autoprefixer** - Prefijos CSS automáticos

## 📦 Scripts disponibles

```bash
# Desarrollo
npm start              # Inicia Vite para desarrollo de interfaz
npm run dev            # Alias de desarrollo compatible con Vercel CLI

# Producción
npm run build          # Genera build optimizado para producción
npm run serve          # Previsualiza el build de producción

# Utilidades
npm run lint           # Ejecuta el linter (si está configurado)
```

## 🌐 Despliegue

### Desplegar en Vercel

1. Haz fork del repositorio
2. Importa el proyecto en [Vercel](https://vercel.com)
3. Configura las variables de entorno en el dashboard de Vercel
4. Despliega automáticamente

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/tu-usuario/subfinder)

### Desplegar en Netlify

1. Conecta tu repositorio a [Netlify](https://netlify.com)
2. Configura el comando de build: `npm run build`
3. Configura el directorio de publicación: `build`
4. Añade las variables de entorno
5. Despliega

## 🤝 Contribuciones

¡Las contribuciones son bienvenidas! Si quieres mejorar SubFinder, sigue estos pasos:

### Cómo contribuir

1. **Fork el proyecto**
   ```bash
   # Haz clic en el botón "Fork" en GitHub
   ```

2. **Crea una rama para tu feature**
   ```bash
   git checkout -b feature/nueva-funcionalidad
   ```

3. **Realiza tus cambios**
   - Escribe código limpio y bien documentado
   - Sigue las convenciones de estilo del proyecto
   - Añade tests si es posible

4. **Commit tus cambios**
   ```bash
   git commit -m "feat: añade nueva funcionalidad increíble"
   ```
   
   Usamos [Conventional Commits](https://www.conventionalcommits.org/):
   - `feat:` nueva funcionalidad
   - `fix:` corrección de bug
   - `docs:` cambios en documentación
   - `style:` cambios de formato (no afectan el código)
   - `refactor:` refactorización de código
   - `test:` añadir o modificar tests
   - `chore:` tareas de mantenimiento

5. **Push a tu rama**
   ```bash
   git push origin feature/nueva-funcionalidad
   ```

6. **Abre un Pull Request**
   - Describe claramente los cambios realizados
   - Referencia cualquier issue relacionado
   - Espera el review del equipo

### Reportar bugs

Si encuentras un bug, por favor [abre un issue](https://github.com/KevPatterson/subfinder/issues) con:

- Descripción clara del problema
- Pasos para reproducirlo
- Comportamiento esperado vs. comportamiento actual
- Screenshots si es posible
- Información del navegador/sistema operativo

### Sugerir mejoras

¿Tienes una idea para mejorar SubFinder? [Abre un issue](https://github.com/KevPatterson/subfinder/issues) con la etiqueta `enhancement` y describe:

- El problema que resuelve tu sugerencia
- Cómo funcionaría la mejora
- Posibles alternativas consideradas

### Código de conducta

Este proyecto sigue el [Contributor Covenant Code of Conduct](https://www.contributor-covenant.org/). Al participar, se espera que mantengas un ambiente respetuoso y acogedor para todos.

## 🐛 Problemas conocidos

- [ ] El scraping de algunos sitios puede fallar si cambian su estructura HTML
- [ ] Las búsquedas sin API keys configuradas tienen resultados limitados
- [ ] Algunos subtítulos pueden no tener imágenes de póster disponibles

## 🗺️ Roadmap

- [ ] Soporte para más idiomas
- [ ] Descarga directa de subtítulos (sin redirección)
- [ ] Sistema de calificaciones y comentarios
- [ ] Sincronización automática de subtítulos
- [ ] Modo claro/oscuro (actualmente solo oscuro)
- [ ] PWA (Progressive Web App) con soporte offline
- [ ] Integración con servicios de streaming
- [ ] API pública para desarrolladores

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Consulta el archivo [LICENSE](LICENSE) para más detalles.

```
MIT License

Copyright (c) 2026 SubFinder

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## 👥 Autores

- **Tu Nombre** - *Desarrollo inicial* - [@KevPatterson](https://github.com/KevPatterson)

## 🙏 Agradecimientos

- [OpenSubtitles](https://www.opensubtitles.com/) por su API de subtítulos
- [Subdl](https://subdl.com/) por su servicio de subtítulos
- [Supabase](https://supabase.com/) por el backend as a service
- [Vercel](https://vercel.com/) por el hosting
- Todos los [contribuidores](https://github.com/KevPatterson/subfinder/contributors) que han ayudado a mejorar este proyecto

## 📞 Contacto

¿Preguntas? ¿Sugerencias? ¿Quieres colaborar?

- **GitHub Issues**: [Crear issue](https://github.com/KevPatterson/subfinder/issues)

---

<p align="center">
  Hecho con ❤️ para la comunidad cubana
</p>

<p align="center">
  <a href="#subfinder-">Volver arriba</a>
</p>
