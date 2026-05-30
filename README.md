# 📋 TaskSync

Aplicación web colaborativa para la gestión de tareas en tiempo real desarrollada con Angular, Node.js, Axios y Socket.IO.

## 🎯 Objetivo

Desarrollar una aplicación que permita crear, visualizar y eliminar tareas utilizando peticiones HTTP asíncronas mediante Axios y actualización en tiempo real mediante Socket.IO.

---

# 🛠️ Tecnologías utilizadas

### Frontend

* Angular
* TypeScript
* Axios
* Socket.IO Client
* HTML5
* CSS3

### Backend

* Node.js
* Express.js
* Socket.IO
* Axios
* CORS

---

# 📂 Estructura del proyecto

```text
EXAM4
│
├── server
│   ├── server.js
│   ├── data.json
│   ├── package.json
│   └── node_modules
│
└── tasksync
    ├── src
    │   ├── app
    │   │   ├── components
    │   │   │   ├── task-form
    │   │   │   └── task-list
    │   │   └── services
    │   │       ├── task.ts
    │   │       └── socket.ts
    │   └── styles.css
    │
    ├── angular.json
    ├── package.json
    └── node_modules
```

---

# ⚙️ Instalación

## 1. Clonar el repositorio

```bash
git clone <URL_DEL_REPOSITORIO>
```

## 2. Instalar dependencias del backend

```bash
cd server
npm install
```

## 3. Instalar dependencias del frontend

```bash
cd ../tasksync
npm install
```

---

# ▶️ Ejecución

## Iniciar Backend

Ubicarse en la carpeta server:

```bash
cd server
node server.js
```

Salida esperada:

```text
Servidor ejecutándose en puerto 3000
```

---

## Iniciar Frontend

Abrir una nueva terminal:

```bash
cd tasksync
ng serve
```

Salida esperada:

```text
Local: http://localhost:4200/
```

Abrir en el navegador:

```text
http://localhost:4200
```

---

# 🔄 Funcionamiento

1. El usuario escribe una tarea.
2. Angular envía la información al servidor mediante Axios.
3. El servidor guarda la tarea.
4. Socket.IO emite un evento a todos los clientes conectados.
5. La lista de tareas se actualiza automáticamente sin recargar la página.
6. Cuando una tarea es eliminada, todos los usuarios visualizan el cambio en tiempo real.

---

# 📡 Integración de Axios

Axios fue utilizado para realizar las operaciones CRUD entre Angular y Node.js mediante peticiones HTTP.

### Obtener tareas

```typescript
await axios.get(API);
```

### Agregar tarea

```typescript
await axios.post(API, task);
```

### Actualizar tarea

```typescript
await axios.put(`${API}/${id}`, task);
```

### Eliminar tarea

```typescript
await axios.delete(`${API}/${id}`);
```

---

# ⚡ Integración de Socket.IO

Socket.IO permite que los cambios realizados por un usuario sean visibles inmediatamente para todos los usuarios conectados.

### Eventos implementados

* taskAdded
* taskUpdated
* taskDeleted

### Cliente Angular

```typescript
socket = io('http://localhost:3000');
```

### Escucha de eventos

```typescript
this.socket.on('taskAdded', callback);
this.socket.on('taskUpdated', callback);
this.socket.on('taskDeleted', callback);
```

---

# 📸 Evidencias

Vea video en plataforma

# ✅ Resultados obtenidos

Se desarrolló una aplicación web colaborativa que integra comunicación HTTP mediante Axios y comunicación en tiempo real mediante Socket.IO. La solución permite gestionar tareas de manera eficiente, actualizando automáticamente la información entre usuarios conectados sin necesidad de recargar la página, demostrando el funcionamiento conjunto de tecnologías modernas para aplicaciones web en tiempo real.

---

# 👨‍💻 Autor
Wendolyn Axel Moran Hernandez

Asignatura: Desarrollo Full Stack

Actividad: Integración de Axios y Socket.IO en Angular

