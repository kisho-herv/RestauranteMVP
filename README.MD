# 🍽️ RestauranteMVP - Sistema de Gestión de Restaurante

Sistema fullstack tipo POS para restaurante con gestión de mesas, menú, comandas y autenticación de usuarios.

---

# 🚀 Tecnologías

Backend:
- Node.js
- Express
- Sequelize ORM
- PostgreSQL
- JWT
- bcrypt
- dotenv

Frontend:
- React (Vite)
- Axios
- JavaScript

---

# 📁 Estructura

RestauranteMVP/
├── client/   (Frontend React)
└── server/   (Backend Node + Express)

---

# ⚙️ Requisitos

- Node.js >= 18
- PostgreSQL instalado y corriendo
- npm

---

# 🗄️ Base de datos

CREATE DATABASE restaurante_db;

---

# 🔐 Variables de entorno (.env en /server)

DB_NAME=restaurante_db
DB_USER=postgres
DB_PASSWORD=tu_password
DB_HOST=localhost
DB_PORT=5432

JWT_SECRET=tu_clave_secreta_super_segura
PORT=3000

---

# 📥 Instalación

## Backend
cd server
npm install
npm run dev

Backend: http://localhost:3000

---

## Frontend
cd client
npm install
npm run dev

Frontend: http://localhost:5173

---

# 🔑 Uso

1. Abrir http://localhost:5173
2. Registrarse o iniciar sesión
3. Acceder al dashboard

---

# 📊 Funcionalidades

Mesas:
- Crear mesas
- Ver estado (Libre / Ocupada)
- Eliminar mesas

Menú:
- Agregar productos
- Eliminar productos

Comandas:
- Crear comanda por mesa
- Agregar productos
- Calcular total
- Cerrar comanda

Dashboard:
- Total mesas
- Mesas libres y ocupadas
- Productos del menú
- Comandas activas

---

# 🔐 Autenticación

- Login con JWT
- Token guardado en localStorage
- Axios envía token automáticamente
- Rutas protegidas en backend

---

# ⚠️ Notas

- Backend debe iniciarse antes del frontend
- PostgreSQL debe estar activo
- Si hay errores de tablas usar:
sequelize.sync({ alter: true })

---

# 🧠 Flujo

Registro/Login → JWT → Dashboard → Gestión de Mesas/Comandas/Menu

---

# 📌 Estado

✔ CRUD completo  
✔ JWT funcionando  
✔ Relaciones BD correctas  
✔ Dashboard funcional  
✔ Sistema POS básico

---

# 👨‍💻 Autor Kisho

Sistema fullstack tipo restaurante POS

Servidor correrá en: http://localhost:3000