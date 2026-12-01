# Adopti — Frontend

Frontend web de **Adopti**, plataforma para conectar refugios y adoptantes de mascotas. Interfaz construida con React + TypeScript sobre una arquitectura de microservicios.

## Stack

**Core**
- React + TypeScript
- Vite
- Tailwind CSS + shadcn/ui (Radix UI)

**Datos y comunicación**
- Apollo Client (GraphQL)
- Axios (REST)
- STOMP.js (WebSockets para chat en tiempo real)

**Funcionalidades**
- React Router DOM — navegación
- React Hook Form + Zod — formularios y validación
- Firebase — autenticación y servicios
- Framer Motion — animaciones
- Spline — gráficos 3D interactivos

**Deploy**
- Docker + NGINX

## Cómo correrlo

```bash
# Instalar dependencias
npm install

# Configurar variables de entorno
cp .env.example .env
# editar .env con los valores correctos

# Levantar en modo desarrollo
npm run dev

# Build de producción
npm run build

# Previsualizar build
npm run preview
```

## Variables de entorno

Las variables están documentadas en [`.env.example`](./.env.example). Incluyen endpoints de los microservicios y credenciales de Firebase.

## Deploy con Docker

```bash
docker build -t adopti-frontend .
docker run -p 80:80 adopti-frontend
```

El `Dockerfile` construye la app y la sirve con NGINX usando la configuración en `nginx.conf`.

## Estructura

```
.
├── src/                # Código fuente (componentes, páginas, hooks)
├── public/
├── skills/             # Reglas y utilidades para asistentes de IA
├── Dockerfile
├── nginx.conf
├── firebase.json
├── vite.config.ts
├── tailwind.config.ts
└── components.json     # Configuración de shadcn/ui
```

## Relacionado

Este frontend consume los microservicios del ecosistema Adopti:
- [`gateway`](https://github.com/Adopti-Swarch2026i/gateway) — API Gateway
- [`pets-service`](https://github.com/Adopti-Swarch2026i/pets-service) — CRUD de mascotas
- [`matching-service`](https://github.com/Adopti-Swarch2026i/matching-service) — Matching
- [`chat-service`](https://github.com/Adopti-Swarch2026i/chat-service) — Mensajería
- [`media-service`](https://github.com/Adopti-Swarch2026i/media-service) — Multimedia
- [`notification-service`](https://github.com/Adopti-Swarch2026i/notification-service) — Notificaciones
- [`reverse-proxy`](https://github.com/Adopti-Swarch2026i/reverse-proxy) — NGINX + TLS/mTLS
- [`frontend-ssr`](https://github.com/Adopti-Swarch2026i/frontend-ssr) — Frontend con SSR
- [`adopti-mobile-app-arquisoft`](https://github.com/Adopti-Swarch2026i/adopti-mobile-app-arquisoft) — App móvil (Flutter)
- [`Compose`](https://github.com/Adopti-Swarch2026i/Compose) — docker-compose

---

*Proyecto académico — Arquitectura de Software · Universidad Nacional de Colombia*
