---
name: Mascotas Perdidas Prototipo 1
overview: "Construir el primer prototipo vertical de 'Mascotas Perdidas y Encontradas' con arquitectura distribuida: Dashboard (Python/REST), Chat en tiempo real (Java/GraphQL+WebSocket), Login (Firebase Auth), PostgreSQL + Firestore."
todos:
  - id: setup-project
    content: "Crear estructura del proyecto: carpetas, docker-compose.yml base, Dockerfiles, archivos de configuracion"
    status: pending
  - id: firebase-config
    content: Configurar proyecto Firebase (Auth + Firestore), generar credenciales y SDK config para frontend y backend
    status: pending
  - id: pets-service
    content: "Implementar Pets Service (Python/FastAPI): modelos SQLAlchemy, endpoints REST CRUD, validacion de Firebase JWT, conexion a PostgreSQL"
    status: pending
  - id: chat-service
    content: "Implementar Chat Service (Java/Spring Boot): schema GraphQL, WebSocket STOMP, modelo de mensajes en Firestore, validacion Firebase JWT"
    status: pending
  - id: frontend
    content: "Implementar Frontend (React/Vite/TypeScript): paginas Login (Firebase), Dashboard (REST), Chat (GraphQL+WebSocket); routing y auth context"
    status: pending
  - id: docker-integration
    content: Configurar Docker Compose final, probar despliegue local de todos los servicios
    status: pending
  - id: readme-docs
    content: "Escribir README.md completo: info equipo, descripcion sistema, vista C&C, estilos arquitectonicos, elementos/relaciones, instrucciones de despliegue"
    status: pending
isProject: false
---

# Prototipo 1 - Mascotas Perdidas y Encontradas (Revisado)

## Cambios respecto al plan anterior

- **Firebase** reemplaza al Auth Service custom: maneja autenticacion (Firebase Auth) y base de datos NoSQL (Firestore)
- **Backend en Python y Java** (en lugar de Go y Node.js)
- Se genera documentacion completa en Markdown segun los requisitos del PDF

## Verificacion de Requisitos No Funcionales

- **Arquitectura distribuida**: 2 microservicios backend + Firebase (servicio cloud) + 1 BD relacional
- **Componente de presentacion (web frontend)**: React + Vite (TypeScript)
- **Al menos 2 componentes logicos**: Pets Service (Python/FastAPI) + Chat Service (Java/Spring Boot)
- **Al menos 2 componentes de datos**: PostgreSQL (relacional) + Firebase Firestore (NoSQL)
- **Al menos 2 tipos de conectores HTTP**: REST API (Pets Service) + GraphQL (Chat Service)
- **Al menos 3 lenguajes de programacion**: TypeScript/JavaScript, Python, Java
- **Despliegue orientado a contenedores**: Docker Compose

## Arquitectura C&C

```mermaid
graph TB
    subgraph presentation ["Capa de Presentacion"]
        FE["Frontend<br/>React + Vite<br/>(TypeScript)"]
    end

    subgraph cloud ["Servicios Cloud"]
        FB_AUTH["Firebase Auth"]
        FB_FS["Firebase Firestore<br/>(NoSQL)"]
    end

    subgraph logic ["Capa Logica"]
        PETS["Pets Service<br/>Python + FastAPI<br/>(REST API)"]
        CHAT["Chat Service<br/>Java + Spring Boot<br/>(GraphQL + WebSocket)"]
    end

    subgraph data ["Capa de Datos"]
        PG["PostgreSQL<br/>(Relacional)"]
    end

    FE -->|"Firebase SDK"| FB_AUTH
    FE -->|"REST API (HTTP)"| PETS
    FE -->|"GraphQL (HTTP)"| CHAT
    FE -->|"WebSocket (STOMP)"| CHAT

    PETS -->|"JDBC"| PG
    PETS -.->|"Valida JWT"| FB_AUTH
    CHAT -->|"Admin SDK"| FB_FS
    CHAT -.->|"Valida JWT"| FB_AUTH
```



## Componentes en Detalle

### 1. Frontend - React + Vite (TypeScript)

- **Lenguaje**: TypeScript (Lenguaje 1)
- **Responsabilidad**: SPA con 3 vistas principales
  - **Login/Registro**: usa Firebase Auth SDK directamente (Google Sign-In, email/password)
  - **Dashboard**: listado/grid de mascotas perdidas y encontradas con filtros, formulario para crear reporte
  - **Chat**: interfaz de mensajeria en tiempo real via WebSocket
- **Librerias clave**: React Router, Firebase SDK, Axios (REST), Apollo Client (GraphQL), STOMP.js (WebSocket)
- **Estructura**:

```
frontend/
  src/
    components/      (PetCard, ChatMessage, Navbar, etc.)
    pages/           (LoginPage, DashboardPage, ChatPage)
    services/        (api.ts, graphql.ts, websocket.ts)
    config/          (firebase.ts)
    context/         (AuthContext.tsx)
    App.tsx
    main.tsx
  Dockerfile
  nginx.conf
```

### 2. Pets Service - Python + FastAPI

- **Lenguaje**: Python (Lenguaje 2)
- **Conector**: REST API (tipo de conector HTTP #1)
- **Responsabilidad**: CRUD de reportes de mascotas perdidas/encontradas, datos del dashboard
- **Base de datos**: PostgreSQL (tablas `pets`, `reports`)
- **Autenticacion**: valida Firebase JWT tokens en cada request protegido (middleware)
- **Endpoints REST**:
  - `GET /api/pets` - listar mascotas (con filtros: status, type, date)
  - `GET /api/pets/{id}` - detalle de mascota
  - `POST /api/pets` - crear reporte de mascota (requiere auth)
  - `PUT /api/pets/{id}` - actualizar reporte (requiere auth)
  - `DELETE /api/pets/{id}` - eliminar reporte (requiere auth)
  - `GET /api/pets/stats` - estadisticas para dashboard
- **Estructura**:

```
pets-service/
  app/
    main.py          (FastAPI app + CORS)
    models.py        (SQLAlchemy models)
    schemas.py       (Pydantic schemas)
    routes.py        (endpoints REST)
    database.py      (conexion PostgreSQL)
    firebase_auth.py (middleware validacion JWT)
  requirements.txt
  Dockerfile
```

### 3. Chat Service - Java + Spring Boot

- **Lenguaje**: Java (Lenguaje 3)
- **Conector**: GraphQL (tipo de conector HTTP #2) + WebSocket (STOMP)
- **Responsabilidad**: mensajeria en tiempo real, historial de conversaciones
- **Base de datos**: Firebase Firestore (colecciones `conversations`, `messages`)
- **Autenticacion**: valida Firebase JWT tokens
- **Schema GraphQL** (para consultas de historial):
  - `Query { conversations(userId: String!): [Conversation], messages(conversationId: String!): [Message] }`
  - `Mutation { createConversation(participantIds: [String!]!): Conversation }`
- **WebSocket STOMP** (para tiempo real):
  - `/ws` - endpoint de conexion WebSocket
  - `/topic/chat/{conversationId}` - suscripcion a mensajes de una conversacion
  - `/app/chat.send` - enviar mensaje
- **Estructura**:

```
chat-service/
  src/main/java/com/petfinder/chat/
    ChatApplication.java
    config/
      WebSocketConfig.java
      GraphQLConfig.java
      FirebaseConfig.java
    model/
      Message.java
      Conversation.java
    resolver/
      ChatQueryResolver.java
      ChatMutationResolver.java
    controller/
      ChatWebSocketController.java
    service/
      ChatService.java
      FirebaseAuthService.java
  src/main/resources/
    application.yml
    graphql/schema.graphqls
  pom.xml
  Dockerfile
```

### 4. Bases de Datos

- **PostgreSQL** (relacional): almacena datos de mascotas y reportes con esquema estructurado, foreign keys, indices para busquedas eficientes
- **Firebase Firestore** (NoSQL): almacena mensajes y conversaciones del chat. Modelo documental flexible, ideal para datos semi-estructurados y consultas en tiempo real

### 5. Firebase

- **Firebase Auth**: maneja registro, login (email/password, Google), generacion de JWT tokens
- **Firebase Firestore**: base de datos NoSQL documental para el chat
- No requiere contenedor propio (servicio cloud de Google)

## Docker Compose

```
docker-compose.yml
  services:
    frontend       (puerto 80, Nginx sirve build de React)
    pets-service   (puerto 8000, Python/FastAPI)
    chat-service   (puerto 8080, Java/Spring Boot)
    postgres       (puerto 5432, volumen persistente)
  networks:
    app-network    (red bridge compartida)
```

- Firebase es servicio cloud, no necesita contenedor
- 4 contenedores en total: frontend + 2 backends + PostgreSQL

## Estructura del Proyecto

```
proyecto/
  frontend/              # React + Vite (TypeScript)
  pets-service/          # Python + FastAPI (REST)
  chat-service/          # Java + Spring Boot (GraphQL + WebSocket)
  docker-compose.yml     # Orquestacion de contenedores
  README.md              # Documentacion completa del artefacto
  firebase-config/       # Credenciales Firebase (service account key)
```

## Flujos Principales

```mermaid
sequenceDiagram
    participant U as Usuario
    participant FE as Frontend
    participant FB as Firebase
    participant PETS as Pets Service
    participant CHAT as Chat Service
    participant PG as PostgreSQL
    participant FS as Firestore

    Note over U,FS: Flujo de Login
    U->>FE: Ingresa credenciales
    FE->>FB: signInWithEmailAndPassword
    FB-->>FE: Firebase JWT Token
    FE->>FE: Almacena token en contexto

    Note over U,FS: Flujo de Dashboard
    U->>FE: Navega al dashboard
    FE->>PETS: GET /api/pets (REST + JWT)
    PETS->>FB: Valida JWT
    FB-->>PETS: Token valido
    PETS->>PG: SELECT mascotas
    PG-->>PETS: Resultados
    PETS-->>FE: JSON mascotas
    FE->>FE: Renderiza dashboard

    Note over U,FS: Flujo de Chat
    U->>FE: Abre conversacion
    FE->>CHAT: GraphQL query messages (HTTP + JWT)
    CHAT->>FB: Valida JWT
    CHAT->>FS: Consulta historial
    FS-->>CHAT: Mensajes
    CHAT-->>FE: Historial GraphQL
    FE->>CHAT: WebSocket CONNECT
    U->>FE: Envia mensaje
    FE->>CHAT: STOMP /app/chat.send
    CHAT->>FS: Guarda mensaje
    CHAT-->>FE: STOMP /topic/chat/id
```



## Documentacion README.md

El README.md final debe contener las secciones exigidas por el PDF:

1. **Equipo**: nombre del equipo, nombres completos de los integrantes
2. **Sistema de Software**: nombre ("PetFinder" o similar), logo, descripcion del dominio
3. **Estructuras Arquitectonicas**:
  - **Vista C&C**: diagrama mermaid con todos los componentes y conectores
  - **Estilos arquitectonicos**: cliente-servidor, microservicios, publish-subscribe (WebSocket)
  - **Elementos y relaciones**: tabla describiendo cada componente, su tipo, tecnologia, responsabilidad y conexiones
4. **Prototipo**: instrucciones paso a paso para desplegar con `docker-compose up`

