# Portafolio Web — Jhonny Yunda

Portafolio profesional de **Jhonny Yunda**, Tecnólogo en Análisis y Desarrollo de Software (SENA) y Desarrollador Full Stack en Neiva, Huila — Colombia.

## Características principales

- **Identidad visual pro:** pantalla de carga con logo `<JY>`, ventana IDE flotante en el Hero con código real de fondo, efecto máquina de escribir y cinta animada de tecnologías.
- **Interactividad avanzada:** paleta de comandos rápida (`Ctrl + K`), terminal interactiva (`jhonny@dev:~$`), efecto *Spotlight* en tarjetas, animaciones al hacer scroll y barra de progreso de lectura.
- **Bilingüe y adaptable:** cambio instantáneo de idioma (**ES / EN**) y tema (**Claro / Oscuro**) guardados automáticamente en `localStorage`.
- **Integraciones reales:**
  - Repositorios públicos en vivo desde la API de GitHub (`jhonnyyunda86`).
  - Formulario de contacto conectado a **Web3Forms** con envío directo a correo + acceso rápido a **WhatsApp**.
  - Visor integrado y descarga directa de **Hoja de Vida en PDF** (`frontend/public/cv-jhonny-yunda.pdf`).
  - Modal de **Compartir / Código QR** listo para tarjetas o CV.
- **Secciones completas:** Inicio, Sobre mí, Servicios, Cómo trabajo (4 pasos), Proyectos con modal detallado, GitHub, Habilidades, Experiencia, Certificaciones y logros, Terminal, FAQ y Contacto.

## Stack utilizado

- **Frontend:** React 19, Create React App (`react-scripts`), Tailwind CSS 3
- **APIs & Servicios:** GitHub REST API, Web3Forms, QR Code API

## Ejecutar en local

```powershell
cd frontend
npm install --legacy-peer-deps
npm start
```

Para generar la versión de producción:

```powershell
cd frontend
npm run build
```

## Despliegue gratuito en Vercel (recomendado)

El proyecto ya incluye `vercel.json` listo para producción:

1. Sube esta carpeta a un repositorio en tu cuenta de GitHub (`https://github.com/jhonnyyunda86`).
2. Entra a [vercel.com](https://vercel.com/), inicia sesión con GitHub y haz clic en **Add New → Project**.
3. Selecciona tu repositorio y haz clic en **Deploy** (Vercel detectará `vercel.json` automáticamente y te dará una URL gratuita `https://tu-portafolio.vercel.app`).

## Personalización rápida

Todos los textos, proyectos, enlaces, habilidades, experiencia y claves se administran desde un solo archivo:

- `frontend/src/data/portfolioData.js`
