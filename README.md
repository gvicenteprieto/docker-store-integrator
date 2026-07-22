# Store Integrator API (Node.js + MySQL + Docker)

API Backend desarrollada con **Node.js** y **Express**, orquestada mediante **Docker Compose** junto a una base de datos **MySQL 8.0** y el gestor gráfico **phpMyAdmin**.

El sistema consume datos de la API pública *FakeStore*, los persiste en MySQL y los expone mediante endpoints REST consumibles.

---

## Tecnologías y Características Clave

* **Orquestación con Docker Compose:** Gestión de contenedores aislados y red interna unificada.
* **Autoinicialización de la BD:** Creación automática del esquema inicial mediante scripts SQL (`init.sql`) vinculados a volúmenes de Docker.
* **Manejo Seguro de Credenciales:** Parametrización mediante variables de entorno (`.env`).
* **Resiliencia & Performance:** Implementación de *Connection Pool* para MySQL, manejo de errores asíncronos (`try/catch/finally`) y endpoint de salud (`/health`).

---

## Estructura del Proyecto

```text
docker-practica-node/
 ├─ init-scripts/
 │   └─ init.sql          # Script de autoinicialización de la Base de Datos
 ├─ node-app/
 │   ├─ Dockerfile        # Configuración de la imagen de Node.js
 │   ├─ index.js          # Servidor Express y lógica de endpoints
 │   └─ package.json
 ├─ .env.example          # Plantilla de variables de entorno
 ├─ .gitignore            # Ignora archivos sensibles y dependencias
 ├─ docker-compose.yml    # Orquestación de servicios (MySQL, Node, phpMyAdmin)
 └─ README.md
```

---

## Instalación y Despliegue. 

1. Clonar el repositorio

```
git clone [https://github.com/gvicenteprieto/docker-store-integrator.git](https://github.com/gvicenteprieto/docker-store-integrator.git)
cd docker-store-integrator
```

2. Configurar variables de entorno
Crea un archivo .env en la raíz basándote en la plantilla:
```
cp .env.example .env
```

3. Levantar el entorno con Docker Compose
```
docker-compose up -d --build
```

4. Detener los servicios
```
docker-compose down
```

---

## Endpoints de la API

| Método | Endpoint | Descripción |
| :--- | :--- | :--- |
| `GET` | `/health` | Verifica el estado del servidor Express y devuelve marcas de tiempo. |
| `GET` | `/importar` | Sincroniza datos desde FakeStore API e inserta/actualiza en MySQL. |
| `GET` | `/productos-db` | Consulta y retorna todos los productos almacenados en la BD. |
| `GET` | `http://localhost:8080` | Interfaz gráfica de administración phpMyAdmin. |

---

## Conceptos y Aprendizajes Técnicos

* **Resolución de Nombres en Docker:** El `DB_HOST=mysql` apunta directamente al nombre del servicio definido en `docker-compose.yml`, permitiendo la comunicación dentro de la red interna de Docker sin recurrir a IP fijas.
* **Persistencia de Datos:** Se utilizan volúmenes nombrados (`mysql_data`) para mantener los datos de la base intactos incluso tras detener o destruir los contenedores.
* **Principio de Mínimo Privilegio / Seguridad:** Toda la información sensible (contraseñas y credenciales) se encuentra fuera del control de versiones mediante `.gitignore` y gestionada con `.env`.