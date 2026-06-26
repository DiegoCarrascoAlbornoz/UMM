# 🍄 Mario World — Sitio web MVC

Aplicacion web para gestionar el catalogo de videojuegos del negocio **Mario World**,
una tienda especializada en la franquicia Mario. Implementada con **Node.js + Express + MySQL + EJS + Bootstrap**
siguiendo arquitectura **MVC** clasica.

---

## 1. Integrante y aporte

**Diego Carrasco** — Desarrollo tecnico completo del proyecto:

- **Backend (Express + MVC):** `server.js`, `config/db.js`, modelos (`models/Game.js`, `models/User.js`),
  controladores (`controllers/authController.js`, `controllers/gameController.js`, `controllers/publicController.js`)
  y rutas (`routes/publicRoutes.js`, `routes/authRoutes.js`, `routes/adminRoutes.js`).
- **Base de datos MySQL:** diseno e implementacion del archivo `database.sql` con las tablas `users` y `games`,
  incluyendo datos de prueba.
- **Autenticacion:** formulario de login, validacion contra BD, manejo de sesiones con `express-session` y
  middleware `requireAuth` que protege todo el panel.
- **CRUD completo de juegos:** crear, listar, editar y eliminar registros desde el panel de administracion.
- **Vista publica (EJS + Bootstrap 5):** `views/index.ejs` con hero, navbar, catalogo de juegos y seccion
  "Sobre nosotros", mas estilos personalizados en `public/css/styles.css`.
- **JavaScript del frontend:** validacion en tiempo real de los formularios (`public/js/validation.js`),
  confirmacion de eliminacion, scroll suave y manipulacion del DOM (`public/js/main.js`).

---

## 2. Descripcion del proyecto

**Mario World** es una tienda/archivo digital del universo Mario. El sistema resuelve la necesidad
del negocio de mantener actualizado su catalogo de juegos sin depender de un desarrollador:
el administrador puede agregar, editar o eliminar titulos desde un panel protegido por login,
mientras los visitantes ven el catalogo publicado en tiempo real en la pagina principal.

- **Area tematica:** Entretenimiento (Videojuegos)
- **Negocio:** Mario World

---

## 3. Requisitos previos

| Herramienta | Version recomendada |
|---|---|
| **Node.js** | 18.x o superior |
| **npm** | 9.x o superior (incluido con Node) |
| **XAMPP** (o Bitnami WAMP) | 8.x — debe incluir Apache + MySQL + phpMyAdmin |

Verificar instalacion:

```bash
node -v
npm -v
```

---

## 4. Instalacion paso a paso

### 4.1 Obtener el proyecto
Descomprime el ZIP entregado y entra a la carpeta:

```bash
cd mario-mvc
```

### 4.2 Importar la base de datos
1. Inicia **XAMPP** y arranca los servicios **Apache** y **MySQL**.
2. Abre [http://localhost/phpmyadmin](http://localhost/phpmyadmin).
3. Click en **"Importar"** (pestana superior).
4. Selecciona el archivo `database.sql` que esta en la raiz del proyecto.
5. Click en **"Continuar"**. Se creara automaticamente la BD `mario_world` con las tablas y los datos de prueba.

### 4.3 Instalar dependencias

```bash
npm install
```

### 4.4 Ejecutar el servidor

```bash
node server.js
```

Veras en consola:

```
🍄 Mario World corriendo en: http://localhost:3000
```

Abre [http://localhost:3000](http://localhost:3000) en el navegador.

---

## 5. Configuracion de la base de datos

Archivo: **`config/db.js`**

| Parametro | Valor por defecto |
|---|---|
| host | `localhost` |
| user | `root` |
| password | *(vacio)* |
| database | `mario_world` |

> Si tu MySQL usa contrasena (por ejemplo en Bitnami WAMP suele ser `bitnami`), editala en `config/db.js`.

El archivo SQL para importar esta en la **raiz del proyecto**: `database.sql`.

---

## 6. Credenciales de prueba

| Usuario | Contrasena |
|---|---|
| `admin` | `admin123` |
| `mario` | `peach2026` |

Ambos permiten acceder al panel de administracion.

---

## 7. Uso del sistema

### Vista publica — `http://localhost:3000/`
- Hero de bienvenida.
- Navbar con enlaces a Inicio, Catalogo, Sobre nosotros y boton **"Administracion"**.
- Catalogo dinamico con todos los juegos cargados en la BD.
- Seccion "Sobre nosotros".

### Login — `http://localhost:3000/login`
- Formulario con validacion JS en el cliente.
- Si las credenciales son incorrectas se muestra un mensaje de error.
- Si son correctas, redirige al **panel de administracion**.

### Panel de administracion — `http://localhost:3000/admin`
*(requiere sesion activa)*

Operaciones disponibles sobre la tabla `games`:

| Accion | Donde |
|---|---|
| **Listar** | `/admin` |
| **Crear** | boton "+ Nuevo juego" |
| **Editar** | boton "Editar" en cada fila |
| **Eliminar** | boton "Eliminar" (pide confirmacion via JS) |
| **Cerrar sesion** | boton en el navbar |

---

## 8. Estructura del proyecto

```
mario-mvc/
├── server.js                  # Punto de entrada: configura Express, sesiones y rutas
├── package.json               # Dependencias y scripts
├── database.sql               # Script SQL: crea BD, tablas y datos de prueba
├── README.md                  # Este archivo
├── .gitignore                 # Excluye node_modules/ del control de versiones
│
├── config/
│   └── db.js                  # Pool de conexion a MySQL (mysql2/promise)
│
├── models/                    # Capa M: acceso a datos
│   ├── Game.js                # CRUD de la tabla `games`
│   └── User.js                # Consultas sobre la tabla `users`
│
├── controllers/               # Capa C: logica de negocio
│   ├── publicController.js    # Renderiza la vista publica
│   ├── authController.js      # Login, logout y middleware requireAuth
│   └── gameController.js      # Operaciones CRUD de juegos
│
├── routes/                    # Definicion de endpoints
│   ├── publicRoutes.js        # /
│   ├── authRoutes.js          # /login, /logout
│   └── adminRoutes.js         # /admin/* (protegido)
│
├── views/                     # Capa V: plantillas EJS
│   ├── index.ejs              # Pagina publica
│   ├── login.ejs              # Formulario de login
│   ├── 404.ejs                # Pagina de error
│   ├── partials/              # Componentes reutilizables (head, navbar, footer)
│   └── admin/
│       ├── list.ejs           # Listado del panel
│       └── form.ejs           # Formulario crear/editar juego
│
└── public/                    # Archivos estaticos servidos al cliente
    ├── css/styles.css         # Estilos personalizados
    └── js/
        ├── validation.js      # Validacion de formularios (requisito JS)
        └── main.js            # Confirmacion de borrado y scroll suave
```

---

## Checklist de requisitos

- [x] Estructura **MVC** (`models/`, `views/`, `controllers/`, `config/`, `public/`) + `server.js` en raiz
- [x] Base de datos **MySQL** con tabla principal (`games`) y tabla `users` con 2 registros
- [x] **Login** que valida contra la BD y muestra mensaje de error
- [x] **CRUD completo** protegido por sesion
- [x] Vista publica con **Bootstrap**, navbar y logo
- [x] **Boton Administracion** en la vista publica
- [x] **JavaScript** en el frontend (validacion + DOM + confirmacion)
- [x] `node_modules/` en `.gitignore`
- [x] `README.md` detallado
- [x] `database.sql` listo para importar
