# Alcances del Producto

## Primer Release

* **Administración de usuarios, roles y permisos** 
* **Administración de grupos y patrulleros**
* **Gestión de Pago de Cuotas** 

### Rutas Backend

**Base URL:** `/api/v1`

## 1. Auth (`/auth`)
* `POST /auth/register` - Crear cuenta
* `POST /auth/login` - Iniciar sesión
* `POST /auth/logout` - Cerrar sesión

## 2. Usuarios (`/user`)
* `GET /users/me` - Ver mi perfil
* `PATCH /users/me` - Editar mi perfil
* `GET /users` - Listar todos *(Admin)*

## 3. Grupos (`/grupo`)
* `GET /grupo` - Listar todos los grupos
* `GET /grupo/:id` - Ver grupo por id
* `GET /grupo/:id/patrulleros` - Ver patrulleros pertenecientes a un grupo
* `POST /grupo` - Crear nuevo grupo
* `PATCH /grupo/:id` - Actualizar grupo
* `DELETE /products/:id` - Eliminar grupo

## 4. Patrulleros (`/patrullero`)
* `GET /patrullero/:id` - Ver patrullero por id
* `POST /patrullero` - Crear nuevo patrullero
* `PATCH /patrullero/:id` - Actualizar patrullero
* `DELETE /products/:id` - Eliminar patrullero

## Futuros Releases

*Se agregan las siguientes features:* 

* **Administración de Tareas de la comisión**  
    **División de tareas**
    **Registro de ingresos y egresos de cada miembro**
    **Gestión de pedidos de alfajores**

* **Estadísticas y Reportes**  
    
    


 