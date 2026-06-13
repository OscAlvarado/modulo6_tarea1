# Primer API REST con Express.js

Actividad evaluada de backend con Node.js y Express.js.

## Descripción

Este proyecto consiste en una API REST básica para administrar estudiantes.
Los datos se almacenan en un array de objetos JavaScript dentro del archivo `index.js`, sin utilizar base de datos.

La API permite consultar, registrar, actualizar y eliminar estudiantes mediante peticiones HTTP.

## Tecnologías utilizadas

* Node.js
* Express.js
* dotenv
* LiteClient para pruebas

## Instalación

Instalar las dependencias del proyecto:

```bash
npm install
```

## Ejecución del servidor

Ejecutar el servidor en modo desarrollo:

```bash
npm run dev
```

El servidor se ejecutará en:

```bash
http://localhost:3000
```

## Endpoints disponibles

| Método | Endpoint               | Descripción                            |
| ------ | ---------------------- | -------------------------------------- |
| GET    | `/`                    | Ruta principal de prueba               |
| GET    | `/api/estudiantes`     | Obtener todos los estudiantes          |
| GET    | `/api/estudiantes/:id` | Obtener un estudiante por ID           |
| POST   | `/api/estudiantes`     | Registrar un nuevo estudiante          |
| PATCH  | `/api/estudiantes/:id` | Actualizar parcialmente un estudiante  |
| PUT    | `/api/estudiantes/:id` | Actualizar completamente un estudiante |
| DELETE | `/api/estudiantes/:id` | Eliminar un estudiante                 |

## Ejemplo de body para POST

```json
{
  "nombre": "Daniel",
  "apellido": "Ramírez",
  "correo": "daniel.ramirez@email.com",
  "nota": 8.4
}
```

## Ejemplo de body para PATCH

```json
{
  "nota": 9.1
}
```

## Ejemplo de body para PUT

```json
{
  "nombre": "Fernanda",
  "apellido": "Ruiz",
  "correo": "fernanda.ruiz@email.com",
  "nota": 9.6
}
```

## Nota importante

Este proyecto no utiliza base de datos.
Cada vez que se reinicia el servidor, los datos vuelven al estado inicial definido en el array de `index.js`.

## Autor

Oscar Alvarado
