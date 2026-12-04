# WiseLift · Seguimiento de entrenamientos

Prototipo de app web para registrar entrenamientos de gimnasio y ver el progreso, con **modo oscuro** en todas las pantallas.

## Pantallas

| Ruta | Contenido |
|---|---|
| `/login`, `/register` | Acceso con formularios reactivos |
| `/dashboard` | Resumen y nivel del usuario |
| `/workouts` | Rutinas: tarjetas de entrenamiento, ejercicios y formulario para agregar |
| `/progress` | Gráfico de progreso |
| `/profile`, `/settings` | Perfil y ajustes (incluido el tema oscuro) |

Componentes propios: `workout-card`, `exercise-item`, `add-workout-form`, `level-indicator`, `progress-chart` y `sidenav`. Es un prototipo de frontend sin backend.

## Stack

Angular 20 · Angular Material · ng-select · Angular SSR

## Desarrollo local

```bash
npm install
npm start          # http://localhost:4200
```

---

Desarrollado por [Juan Diego Huamán](https://www.linkedin.com/in/juandiegohuaman/)
