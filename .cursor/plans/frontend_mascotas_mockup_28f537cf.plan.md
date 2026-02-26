---
name: Frontend Mascotas Mockup
overview: Planificacion completa del frontend de "Mascotas Perdidas y Encontradas" con React + Vite, arquitectura hexagonal, y mockup de todas las pantallas. Incluye estructura de carpetas, flujo de navegacion, y diseno de cada vista.
todos:
  - id: setup-project
    content: Inicializar proyecto React + Vite + TypeScript, configurar Tailwind y shadcn/ui
    status: completed
  - id: hex-structure
    content: Crear estructura de carpetas hexagonal (domain/, adapters/, config/, context/)
    status: completed
  - id: domain-entities
    content: "Implementar entities: Pet, User, Message, Conversation, Report"
    status: completed
  - id: domain-ports
    content: Definir ports in/out (AuthPort, PetPort, ChatPort, y sus repositorios)
    status: completed
  - id: firebase-adapter
    content: Implementar FirebaseAuthAdapter + AuthContext + rutas protegidas
    status: completed
  - id: login-register
    content: Construir LoginPage y RegisterPage con LoginForm, GoogleSignInButton
    status: completed
  - id: pet-api-adapter
    content: Implementar PetApiAdapter (Axios + interceptor JWT)
    status: completed
  - id: dashboard-page
    content: Construir DashboardPage con PetGrid, PetCard, PetFilters, StatusBadge
    status: completed
  - id: pet-detail-page
    content: Construir PetDetailPage con PetDetailView
    status: completed
  - id: create-report-page
    content: Construir CreateReportPage con ReportForm (React Hook Form + Zod)
    status: completed
  - id: chat-adapters
    content: Implementar ChatGraphQLAdapter (Apollo) + ChatWebSocketAdapter (STOMP)
    status: completed
  - id: chat-page
    content: Construir ChatPage con ConversationList, ChatWindow, MessageBubble, MessageInput
    status: completed
  - id: layout-nav
    content: Construir AppLayout y Navbar con routing (React Router v7)
    status: completed
  - id: docker-setup
    content: Crear Dockerfile + nginx.conf para despliegue en contenedor
    status: completed
isProject: false
---

# Plan: Frontend Mascotas Perdidas - Mockup y Arquitectura

## React + Vite vs Next.js -- Recomendacion

**Recomendacion: React + Vite (TypeScript)**

Razones:

- La app es una SPA detras de autenticacion: no hay beneficio de SSR/SSG para SEO
- Los backends son microservicios separados: no se necesitan API routes de Next.js
- La arquitectura hexagonal requiere control total sobre la estructura de carpetas, sin convenciones de file-based routing que interfieran
- Despliegue Docker mas simple: build estatico servido por Nginx
- Alineado con el plan existente del prototipo
- Para las funcionalidades futuras (adopcion, vacunacion, etc.), una SPA con hexagonal permite agregar "slices" sin tocar el core

---

## Arquitectura Hexagonal del Frontend

La arquitectura hexagonal (Ports & Adapters) separa el **dominio** (logica de negocio) de la **infraestructura** (APIs, UI, storage). Esto permite que cada funcionalidad futura sea un modulo independiente.

```mermaid
graph TB
    subgraph ui ["Adaptadores Driving (UI)"]
        Pages["Pages"]
        Components["Components"]
        Hooks["Hooks"]
    end

    subgraph domain ["Dominio (Core)"]
        UseCases["Use Cases"]
        Entities["Entities"]
        DrivingPorts["Ports In"]
        DrivenPorts["Ports Out"]
    end

    subgraph infra ["Adaptadores Driven (Infra)"]
        RestAPI["REST Adapter - Axios"]
        GqlAPI["GraphQL Adapter - Apollo"]
        WsAdapter["WebSocket Adapter - STOMP"]
        FirebaseAdapter["Firebase Auth Adapter"]
        StorageAdapter["Local Storage Adapter"]
    end

    Pages --> Hooks
    Hooks --> DrivingPorts
    DrivingPorts --> UseCases
    UseCases --> Entities
    UseCases --> DrivenPorts
    DrivenPorts --> RestAPI
    DrivenPorts --> GqlAPI
    DrivenPorts --> WsAdapter
    DrivenPorts --> FirebaseAdapter
    DrivenPorts --> StorageAdapter
```



### Estructura de Carpetas

```
frontend/
  src/
    domain/                         # CORE - sin dependencias externas
      entities/
        Pet.ts                      # Entidad mascota (id, name, species, breed, status, location...)
        User.ts                     # Entidad usuario
        Message.ts                  # Entidad mensaje
        Conversation.ts             # Entidad conversacion
        Report.ts                   # Entidad reporte (lost/found)
      ports/
        in/                         # Driving ports (interfaces que el UI consume)
          AuthPort.ts               # login(), register(), logout(), getCurrentUser()
          PetPort.ts                # listPets(), getPet(), createReport(), updateReport()
          ChatPort.ts               # getConversations(), getMessages(), sendMessage(), subscribe()
        out/                        # Driven ports (interfaces que los adapters implementan)
          AuthRepository.ts         # Contrato para auth (Firebase lo implementa)
          PetRepository.ts          # Contrato para API de mascotas (REST lo implementa)
          ChatRepository.ts         # Contrato para chat (GraphQL + WS lo implementan)
      usecases/
        auth/
          LoginUseCase.ts
          RegisterUseCase.ts
          LogoutUseCase.ts
        pets/
          ListPetsUseCase.ts
          GetPetDetailUseCase.ts
          CreateReportUseCase.ts
          FilterPetsUseCase.ts
        chat/
          LoadConversationsUseCase.ts
          SendMessageUseCase.ts
          SubscribeToMessagesUseCase.ts

    adapters/
      out/                          # Driven adapters (implementan los ports out)
        api/
          PetApiAdapter.ts          # Implementa PetRepository via Axios/REST
          axiosInstance.ts          # Axios config con interceptor JWT
        graphql/
          ChatGraphQLAdapter.ts     # Implementa parte de ChatRepository via Apollo
          queries.ts                # Queries y mutations GraphQL
          apolloClient.ts
        websocket/
          ChatWebSocketAdapter.ts   # Implementa suscripcion real-time via STOMP
          stompClient.ts
        firebase/
          FirebaseAuthAdapter.ts    # Implementa AuthRepository via Firebase SDK
          firebaseConfig.ts
      in/                           # Driving adapters (UI)
        pages/
          LoginPage.tsx
          RegisterPage.tsx
          DashboardPage.tsx
          PetDetailPage.tsx
          CreateReportPage.tsx
          ChatPage.tsx
          NotFoundPage.tsx
        components/
          layout/
            AppLayout.tsx           # Layout con Navbar + contenido
            Navbar.tsx
            Sidebar.tsx
          auth/
            LoginForm.tsx
            RegisterForm.tsx
            GoogleSignInButton.tsx
          pets/
            PetCard.tsx
            PetGrid.tsx
            PetFilters.tsx
            ReportForm.tsx
            PetDetailView.tsx
            StatusBadge.tsx
          chat/
            ConversationList.tsx
            ConversationItem.tsx
            ChatWindow.tsx
            MessageBubble.tsx
            MessageInput.tsx
          shared/
            LoadingSpinner.tsx
            EmptyState.tsx
            ErrorBoundary.tsx
        hooks/
          useAuth.ts                # Hook que expone AuthPort
          usePets.ts                # Hook que expone PetPort
          useChat.ts                # Hook que expone ChatPort
          useWebSocket.ts           # Hook para conexion WS

    config/
      env.ts                        # Variables de entorno tipadas
      routes.ts                     # Definicion de rutas

    context/
      AuthContext.tsx                # Proveedor de autenticacion global
      DependencyContext.tsx          # Inyeccion de dependencias (conecta ports con adapters)

    App.tsx
    main.tsx
    index.css

  components.json                   # Config shadcn/ui
  tailwind.config.ts
  tsconfig.json
  vite.config.ts
  Dockerfile
  nginx.conf
```

### Inyeccion de Dependencias

El archivo `DependencyContext.tsx` conecta los **ports** con los **adapters**. Esto es lo que hace la arquitectura extensible:

```typescript
// Si en el futuro se cambia Firebase por Auth0:
// Solo se reemplaza FirebaseAuthAdapter por Auth0AuthAdapter
// El resto de la app no cambia

const dependencies = {
  authRepository: new FirebaseAuthAdapter(),
  petRepository: new PetApiAdapter(axiosInstance),
  chatRepository: new ChatCompositeAdapter(
    new ChatGraphQLAdapter(apolloClient),   // historial
    new ChatWebSocketAdapter(stompClient)   // real-time
  ),
};
```

---

## Flujo de Navegacion

```mermaid
flowchart TD
    Start["App Init"] --> AuthCheck{"Autenticado?"}
    AuthCheck -->|No| Login["LoginPage"]
    AuthCheck -->|Si| Dashboard["DashboardPage"]

    Login -->|"Email/Password"| Dashboard
    Login -->|"Google Sign-In"| Dashboard
    Login -->|"Link"| Register["RegisterPage"]
    Register -->|"Registro exitoso"| Dashboard

    Dashboard -->|"Click PetCard"| PetDetail["PetDetailPage"]
    Dashboard -->|"Boton Reportar"| CreateReport["CreateReportPage"]
    Dashboard -->|"Navbar Chat"| Chat["ChatPage"]

    PetDetail -->|"Contactar dueno"| Chat
    CreateReport -->|"Submit exitoso"| Dashboard

    Chat -->|"Seleccionar conversacion"| ChatWindow["ChatWindow activo"]
```



---

## Mockup de Pantallas

### Pantalla 1: Login

```
+----------------------------------------------------------+
|                                                          |
|    +-------------------+  +---------------------------+  |
|    |                   |  |                           |  |
|    |   [Logo/Imagen]   |  |   Mascotas Perdidas       |  |
|    |   Ilustracion de  |  |                           |  |
|    |   mascota          |  |   [Google Sign-In Button]| |  |
|    |                   |  |                           |  |
|    |                   |  |   -------- o --------     |  |
|    |                   |  |                           |  |
|    |                   |  |   Email: [___________]    |  |
|    |                   |  |   Password: [________]    |  |
|    |                   |  |                           |  |
|    |                   |  |   [Iniciar Sesion]        |  |
|    |                   |  |                           |  |
|    |                   |  |   No tienes cuenta?       |  |
|    |                   |  |   Registrate aqui         |  |
|    +-------------------+  +---------------------------+  |
|                                                          |
+----------------------------------------------------------+
```

- **Layout**: Split screen (50/50) en desktop, card centrada en mobile
- **Componentes**: `LoginForm`, `GoogleSignInButton`
- **Flujo**: Firebase Auth SDK directo, sin pasar por backend

### Pantalla 2: Register

Identica al Login pero con campos adicionales:

- Nombre completo
- Email
- Password + Confirmar password
- Telefono (opcional)
- Boton "Registrarse"

### Pantalla 3: Dashboard (vista principal post-login)

```
+----------------------------------------------------------+
| [Logo]  Dashboard  Chat  [Avatar + Nombre v]             |
+----------------------------------------------------------+
| Filtros:                                                 |
| [Perdida/Encontrada v] [Especie v] [Ciudad v] [Buscar]  |
+----------------------------------------------------------+
|                                                          |
|  +------------+  +------------+  +------------+          |
|  | [Foto]     |  | [Foto]     |  | [Foto]     |         |
|  |            |  |            |  |            |         |
|  | PERDIDA    |  | ENCONTRADA |  | PERDIDA    |         |
|  | Luna       |  | Max        |  | Rocky      |         |
|  | Gato       |  | Perro      |  | Perro      |         |
|  | Bogota     |  | Medellin   |  | Cali       |         |
|  | Hace 2h    |  | Hace 1d    |  | Hace 3d    |         |
|  +------------+  +------------+  +------------+          |
|                                                          |
|  +------------+  +------------+  +------------+          |
|  | [Foto]     |  | [Foto]     |  | [Foto]     |         |
|  | ...        |  | ...        |  | ...        |         |
|  +------------+  +------------+  +------------+          |
|                                                          |
|                  [Cargar mas...]                         |
|                                                          |
|                              [+ Reportar Mascota] (FAB) |
+----------------------------------------------------------+
```

- **Layout**: Navbar sticky + barra de filtros + grid responsive (3 cols desktop, 2 tablet, 1 mobile)
- **Componentes**: `Navbar`, `PetFilters`, `PetGrid`, `PetCard`, `StatusBadge`
- **PetCard**: foto, badge de estado (rojo=perdida, verde=encontrada), nombre, especie, ubicacion, tiempo relativo
- **Filtros**: tipo (perdida/encontrada), especie (perro/gato/otro), ubicacion, busqueda por texto
- **FAB**: boton flotante "Reportar Mascota" en esquina inferior derecha
- **API**: `GET /api/pets?status=lost&species=dog&city=bogota`

### Pantalla 4: Detalle de Mascota

```
+----------------------------------------------------------+
| [Logo]  Dashboard  Chat  [Avatar + Nombre v]             |
+----------------------------------------------------------+
| [< Volver al dashboard]                                  |
|                                                          |
| +------------------------+  +-------------------------+  |
| |                        |  |                         |  |
| |  [Foto principal]      |  |  PERDIDA (badge rojo)   |  |
| |                        |  |  Luna                   |  |
| |  [thumb] [thumb] [th]  |  |  Gato - Siames          |  |
| |                        |  |  Color: Crema           |  |
| +------------------------+  |  Edad: ~2 anos          |  |
|                              |                         |  |
|                              |  Ubicacion:             |  |
|                              |  Chapinero, Bogota      |  |
|                              |  [Mapa pequeno]         |  |
|                              |                         |  |
|                              |  Fecha: 25 Feb 2026     |  |
|                              |                         |  |
|                              |  Descripcion:           |  |
|                              |  "Se perdio cerca del   |  |
|                              |  parque..."             |  |
|                              |                         |  |
|                              |  Reportado por:         |  |
|                              |  Juan P.                |  |
|                              |                         |  |
|                              |  [Contactar al dueno]   |  |
|                              +-------------------------+  |
+----------------------------------------------------------+
```

- **Layout**: dos columnas en desktop (foto izquierda, info derecha), stack en mobile
- **Componentes**: `PetDetailView`, `StatusBadge`
- **Accion principal**: "Contactar al dueno" crea/abre conversacion de chat
- **API**: `GET /api/pets/{id}`

### Pantalla 5: Crear Reporte

```
+----------------------------------------------------------+
| [Logo]  Dashboard  Chat  [Avatar + Nombre v]             |
+----------------------------------------------------------+
| Reportar Mascota                                         |
|                                                          |
|  Tipo de reporte:                                        |
|  (o) Perdida   ( ) Encontrada                           |
|                                                          |
|  Foto(s): [Arrastra o haz click para subir]              |
|           [preview] [preview] [+]                        |
|                                                          |
|  Nombre:     [___________________]                       |
|  Especie:    [Perro v]                                   |
|  Raza:       [___________________]                       |
|  Color:      [___________________]                       |
|  Edad aprox: [___________________]                       |
|                                                          |
|  Ubicacion:  [___________________] [Usar mi ubicacion]   |
|  Fecha:      [dd/mm/aaaa]                                |
|                                                          |
|  Descripcion:                                            |
|  [___________________________________________]           |
|  [___________________________________________]           |
|                                                          |
|  Contacto:   [Telefono opcional]                         |
|                                                          |
|  [Cancelar]                    [Publicar Reporte]        |
+----------------------------------------------------------+
```

- **Layout**: formulario centrado con max-width
- **Componentes**: `ReportForm` (usa React Hook Form + Zod para validacion)
- **Features**: upload de imagenes, selector de ubicacion, validacion client-side
- **API**: `POST /api/pets` con JWT

### Pantalla 6: Chat

```
+----------------------------------------------------------+
| [Logo]  Dashboard  Chat  [Avatar + Nombre v]             |
+----------------------------------------------------------+
| +-------------------+  +-------------------------------+ |
| | Conversaciones    |  | Juan P. (en linea)     [...]  | |
| |                   |  +---------+---------------------+ |
| | [Avatar] Juan P.  |  |                               | |
| | "Hola, vi tu..."  |  |  [Avatar] Hola! Vi tu        | |
| | Hace 5 min    (2) |  |  publicacion de Luna.         | |
| |                   |  |  Creo que la vi en el          | |
| | [Avatar] Maria L. |  |  parque.         14:30        | |
| | "Gracias por..."  |  |                               | |
| | Hace 1h           |  |         Si! Donde exacta-     | |
| |                   |  |         mente? Puedes          | |
| | [Avatar] Pedro R. |  |         enviarme la            | |
| | "La encontre!"    |  |         ubicacion? [Avatar]   | |
| | Ayer              |  |                    14:32       | |
| |                   |  |                               | |
| |                   |  |  [Avatar] Cerca de la          | |
| |                   |  |  fuente principal.             | |
| |                   |  |  Te envio foto.  14:33        | |
| |                   |  |                               | |
| |                   |  |                               | |
| | [Buscar conv...]  |  +-------------------------------+ |
| +-------------------+  | [Escribir mensaje...] [Enviar]| |
| |                   |  +-------------------------------+ |
+-------------------+----+-------------------------------+ |
+----------------------------------------------------------+
```

- **Layout**: dos paneles (lista izquierda 30%, chat derecho 70%). En mobile: navegacion entre lista y chat
- **Panel izquierdo**: `ConversationList` con `ConversationItem` (avatar, nombre, ultimo mensaje, timestamp, badge no leidos)
- **Panel derecho**: `ChatWindow` con `MessageBubble` (mensajes propios a la derecha en azul, ajenos a la izquierda en gris) + `MessageInput`
- **Real-time**: WebSocket STOMP para mensajes nuevos
- **Historial**: GraphQL query al abrir conversacion
- **API**: 
  - `GraphQL: conversations(userId)` para lista
  - `GraphQL: messages(conversationId)` para historial
  - `STOMP /app/chat.send` para enviar
  - `STOMP /topic/chat/{id}` para recibir

---

## Stack Tecnologico


| Categoria      | Tecnologia                                  |
| -------------- | ------------------------------------------- |
| Framework      | React 19 + Vite 6                           |
| Lenguaje       | TypeScript 5                                |
| UI Components  | shadcn/ui (Tailwind CSS + Radix UI)         |
| Routing        | React Router v7                             |
| State          | React Context + hooks (sin Redux por ahora) |
| Forms          | React Hook Form + Zod                       |
| REST Client    | Axios                                       |
| GraphQL Client | Apollo Client                               |
| WebSocket      | STOMP.js                                    |
| Auth           | Firebase Auth SDK                           |
| Validacion     | Zod                                         |
| Testing        | Vitest + Testing Library                    |
| Deploy         | Docker + Nginx                              |


---

## Extensibilidad Futura

Gracias a la arquitectura hexagonal, cada funcionalidad futura se agrega como un nuevo "slice":

- **Adopcion**: nueva entidad `Adoption`, nuevos ports (`AdoptionPort`), nuevo adapter REST, nuevas pages
- **Vacunacion**: nuevo modulo `vaccination/` con sus propios ports, entities, y adapters
- **Rescate**: nuevo modulo `rescue/` siguiendo el mismo patron
- **Pasaporte Digital**: extension de la entidad `Pet` + nuevo use case
- **Directorio de Servicios**: nuevo modulo `services/` independiente
- **Dashboard Estadisticas**: nuevo use case `GetStatisticsUseCase` + nueva page

Cada modulo nuevo solo necesita:

1. Definir entities en `domain/entities/`
2. Definir ports en `domain/ports/`
3. Implementar use cases en `domain/usecases/`
4. Implementar adapters en `adapters/out/`
5. Crear componentes UI en `adapters/in/`

Sin tocar el codigo existente.