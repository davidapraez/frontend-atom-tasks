# ATOM Tasks — Frontend

Aplicación de gestión de tareas desarrollada con **Angular 17** como parte del Challenge Técnico Fullstack de ATOM.

---

## Tecnologías

| Herramienta | Versión | Uso |
|---|---|---|
| Angular | 17 | Framework principal |
| Angular Material | 17 | Componentes UI y tema |
| TypeScript | 5.x | Tipado estático |
| SCSS | — | Estilos con variables globales |
| RxJS | 7.x | Manejo de flujos asíncronos |
| Jasmine / Karma | — | Pruebas unitarias |

---

## Funcionalidades

- Inicio de sesión por correo electrónico (sin contraseña)
- Creación de usuario con diálogo de confirmación si no existe
- Listado de tareas ordenadas por fecha de creación
- Agregar, editar y eliminar tareas
- Marcar tareas como completadas o pendientes
- Filtros por estado (todas / pendientes / completadas) y por categoría
- Búsqueda en tiempo real con debounce
- Diseño responsive (mobile-first con Angular Material)
- Categorías: Personal, Trabajo, Estudio, Salud, Otro

---

## Arquitectura y decisiones de diseño

### Estructura de carpetas

```
src/app/
├── core/               # Servicios, modelos, guards, interceptores
│   ├── guards/         # authGuard (funcional, protege /tasks)
│   ├── interceptors/   # apiInterceptor (manejo de 401)
│   ├── models/         # Interfaces TypeScript (Task, User, etc.)
│   └── services/       # AuthService, StorageService
├── features/           # Módulos por feature (lazy loading)
│   ├── auth/login/     # Página de login
│   └── tasks/          # Página principal + subcomponentes
│       ├── components/
│       │   ├── task-card/
│       │   ├── task-form/
│       │   ├── task-filter/
│       │   └── task-edit-dialog/
│       └── services/   # TaskService (HTTP)
└── shared/             # Componentes, directivas y helpers reutilizables
    ├── components/     # ConfirmDialog, LoadingSpinner
    ├── directives/     # AutoFocusDirective
    └── helpers/        # date.helper, form.helper
```

### Decisiones técnicas

**Signals en lugar de BehaviorSubject**
Angular 17 introduce Signals como sistema reactivo nativo. Se usó `signal()` y `computed()` para el estado local de tareas y filtros, evitando la verbosidad de `BehaviorSubject` y mejorando la detección de cambios.

**Filtrado en cliente**
Los filtros (estado, categoría, búsqueda) se aplican con `computed()` sobre la lista completa cargada desde el backend. Esto evita llamadas HTTP extra por cada cambio de filtro, dado el volumen de datos esperado.

**Componentes standalone**
Todos los componentes usan `standalone: true`, eliminando la necesidad de NgModules y simplificando las importaciones.

**Lazy loading**
Las rutas `/login` y `/tasks` se cargan de forma diferida con `loadComponent()`, reduciendo el bundle inicial.

**Guard funcional**
`authGuard` usa `inject()` directamente sin necesidad de una clase, siguiendo las buenas prácticas de Angular 17.

**Interceptor funcional**
`apiInterceptor` maneja respuestas 401 redirigiendo al login, centralizado en un solo lugar.

**AutoFocusDirective**
Directiva personalizada `[appAutoFocus]` para mejorar la accesibilidad y UX, aplicando foco automático al campo de búsqueda.

**trackBy en @for**
Se usa `trackById` en el loop de tareas para que Angular no re-renderice el DOM completo al actualizar un ítem.

---

## Cómo ejecutar localmente

### Prerrequisitos

- Node.js 18+
- Backend corriendo en `http://localhost:3000` (ver repositorio backend)

### Instalación

```bash
npm install
```

### Desarrollo

```bash
npm start
# Abre http://localhost:4200
```

### Pruebas unitarias

```bash
npm test
```

37 specs pasando (componentes, servicios, guards, interceptores, helpers).

### Build de producción

```bash
npm run build
# Salida en dist/
```

---

## Variables de entorno

| Archivo | Uso |
|---|---|
| `src/environments/environment.ts` | Desarrollo local (`http://localhost:3000`) |
| `src/environments/environment.prod.ts` | Producción (URL de Cloud Functions) |

---

## Principios aplicados

- **SOLID**: Cada servicio tiene una única responsabilidad. Los componentes solo orquestan, los servicios manejan lógica.
- **DRY**: Helpers compartidos (`getFieldError`, `formatDate`) evitan duplicación.
- **KISS**: Sin abstracciones innecesarias. Los componentes son directos y legibles.
- **YAGNI**: No se implementaron features no requeridas por el challenge.
