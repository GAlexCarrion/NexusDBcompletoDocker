🧠 NexusDB - Core Library Engine
Desarrollado por: Gilmar Alexander Carrión Castillo
Software Development Student - ITSQMET
NexusDB es un ecosistema integral de gestión bibliotecaria diseñado bajo una arquitectura de microservicios. El sistema permite el control de activos, la persistencia de datos mediante contenedores y el monitoreo estadístico en tiempo real.
________________________________________
🏗️ Arquitectura del Sistema
El proyecto se basa en la orquestación de 4 servicios principales, garantizando que todo el entorno (Base de datos, Backend y Frontend) sea portable y escalable.
Servicio	Tecnología	Puerto	Descripción
Base de Datos	PostgreSQL 15	5432	Nodo central de persistencia y auditoría de datos.
Backend API	Spring Boot + JPA	8080	Motor de reglas de negocio y exposición de endpoints REST.
Frontend App	Angular 21 + Tailwind	4200	Interfaz premium con panel administrativo y catálogo público.
Stats Dashboard	React + Highcharts	5173	Micro-frontend independiente integrado como Web Component.
________________________________________
📂 Estructura de NexusDB
Bash
NEXUSDB/
├── docker-compose.yml      # Orquestador maestro de servicios
├── NexusDBBack/            # Código fuente del Backend (Spring Boot)
├── nexusDBFront/           # Código fuente del Frontend (Angular 21)
└── nexus-db-stats/         # Código fuente del Dashboard (React)
________________________________________
🚀 Despliegue con Docker
Gracias a la contenedorización, puedes levantar todo el sistema con un solo comando:
Bash
docker compose up --build
•	Modo silencioso (Background): docker compose up -d
•	Detener servicios: docker compose down
________________________________________
🛠️ Especificaciones de los Servicios
Backend (Java Engine)
Procesa la lógica de préstamos y la gestión de usuarios. Incluye validaciones y mapeos con MapStruct y Lombok.
•	Endpoints clave: /usuarios, /libros, /prestamos.
Frontend (Angular Experience)
Una aplicación reactiva que utiliza Signals para una gestión de estado eficiente.
•	Módulo Público: Exploración de catálogo y gestión de perfil.
•	Módulo Administrativo: Gestión de inventario y monitoreo de préstamos activos/atrasados.
•	Seguridad: Autenticación robusta con Firebase.
Dashboard (Analytics Component)
Microservicio que se incrusta mediante la etiqueta <nexusdb-dashboard>. Visualiza:
•	Distribución de préstamos por estado.
•	Libros con mayor tráfico y descargas.
•	Métricas demográficas de los usuarios.
________________________________________
🔐 Configuración Técnica
Variables configuradas en el entorno de Docker:
•	DB URL: jdbc:postgresql://db:5432/nexus_db
•	Credenciales: postgres / root
________________________________________
🧪 Stack Tecnológico
•	Core: Java 17, Spring Boot, Spring Data JPA, PostgreSQL.
•	Web: Angular 21, Tailwind CSS, RxJS, Signals.
•	Analytics: React 19, TypeScript, Vite, Highcharts.
•	Infra: Docker, Docker Compose, Nginx.

