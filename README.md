# Mi Sistema de Votantes (base)

Este repo contiene un backend mínimo (Node.js + Express) y un frontend React/Vite de ejemplo.
Incluye autenticación por roles (admin, operador, lider) y reportes.

## Backend
- Carpeta: /backend
- Variables de entorno: copia backend/.env.example -> backend/.env y ajusta.
- Ejecutar:
  ```
  cd backend
  npm install
  node server.js
  ```
- Inicializa la base de datos ejecutando `backend/schema.sql` en tu PostgreSQL.

## Frontend
- Carpeta: /frontend
- Proyecto Vite + React (simple)
- Ejecutar:
  ```
  cd frontend
  npm install
  npm run dev
  ```

