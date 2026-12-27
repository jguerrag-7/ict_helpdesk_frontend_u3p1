# J&G Mesa de Ayuda TI · Frontend · Práctica U3-P1

Proyecto base de la práctica U3-P1.

## Requisitos

- Node.js 24
- Backend `ict_helpdesk_backend_u3p1` en ejecución en `http://localhost:8000`

## Instalación

```bash
git clone <url-del-repositorio> ict_helpdesk_frontend_u3p1
cd ict_helpdesk_frontend_u3p1
cp .env.example .env.local
npm install
```

## GitHub Codespaces

Si la computadora no puede ejecutar Docker Desktop: en GitHub, **Code → Codespaces → Create codespace on main**. El servidor se ejecuta en el mismo codespace; clonarlo en una terminal y seguir su README desde `cp .env.example .env`:

```bash
cd /workspaces
git clone https://github.com/jguerrag-7/ict_helpdesk_backend_u3p1.git
```

Después, en otra terminal, seguir aquí desde `cp .env.example .env.local`.

## Desarrollo

```bash
npm run dev
```

Abrir `http://localhost:3000`.

## Origen de las categorías

`CATEGORIES_ADAPTER` en `.env.local` elige el adaptador del puerto de categorías. Hay que reiniciar el cliente después de cambiarlo.

| Valor | Origen |
|---|---|
| `http` (por defecto) | API de Django |
| `memory` | Datos ficticios del propio cliente; los cambios se pierden al reiniciarlo |

El inicio de sesión y las cuentas usan siempre la API de Django.

## Sesión

La sesión se guarda en cookies `httpOnly` que solo lee el servidor de Next.js. Los tokens no llegan al navegador.

| Dónde se necesita | Cómo se obtiene |
|---|---|
| Componente de servidor | `getCurrentProfile()` de `src/ui/session/server-session.ts` |
| Componente de cliente | `useSession()` de `src/ui/session/session-context.tsx` |

Las opciones del menú las envía el servidor desde `apps/core/menu.py`.

## Laboratorio

Los ensayos se crean en `src/app/(workspace)/laboratorio`, separados de las pantallas de la Mesa de Ayuda. La opción «Laboratorio» del menú aparece al iniciar sesión con el rol Supervisor.

Antes de empezar, generar los tickets con el código que asigna el docente, como indica el README del backend.

| Dónde se necesitan los indicadores | Cómo se obtienen |
|---|---|
| Componente de servidor | `(await getContainer()).indicators.getReport.execute({ dateFrom, dateTo })` |
| Componente de cliente | `fetch("/api/indicators?dateFrom=2026-10-01&dateTo=2026-11-30")` |

Los tipos de la respuesta están en `src/modules/indicators/domain/indicator-report.ts`. Si algo falla, la ruta `/api/indicators` responde `{"detail": "mensaje"}` con el código de error.

Para el ensayo del gráfico, instalar Recharts con esta versión:

```bash
npm install --save-exact recharts@3.11.3
```

## Verificación

```bash
npm run lint
npx tsc --noEmit
```

## Producción

```bash
npm run build
npm run start
```

## Rutas

| Ruta |
|---|
| /login |
| /dashboard |
| /categories |
| /categories/new |
| /categories/{id}/edit |
| /laboratorio |
| /api/indicators |
| /users |
| /users/new |
| /users/{id}/edit |
| /account/password |
