import 'dotenv/config';
import express from 'express';

const app = express();
const PORT = process.env.PORT ?? 3000;

app.use(express.json());

// Ruta principal de prueba
app.get('/', (req, res) => {
  res.status(200).json({
    mensaje: 'API REST de estudiantes funcionando correctamente',
  });
});

let alumnos = [
  { id: 1, nombre: 'Alejandro', apellido: 'García', correo: 'alejandro.garcia@email.com', nota: 8.5 },
  { id: 2, nombre: 'Beatriz', apellido: 'López', correo: 'b.lopez99@email.com', nota: 9.2 },
  { id: 3, nombre: 'Carlos', apellido: 'Mendoza', correo: 'mendoza.carlos@email.com', nota: 7.8 },
  { id: 4, nombre: 'Diana', apellido: 'Martínez', correo: 'diana.mtz@email.com', nota: 9.5 },
  { id: 5, nombre: 'Eduardo', apellido: 'Torres', correo: 'e.torres.edu@email.com', nota: 6.4 },
  { id: 6, nombre: 'Fernanda', apellido: 'Ruiz', correo: 'fer.ruiz.v@email.com', nota: 8.8 },
  { id: 7, nombre: 'Gabriel', apellido: 'Soto', correo: 'g.soto_prof@email.com', nota: 7.3 },
  { id: 8, nombre: 'Helena', apellido: 'Castro', correo: 'helena.castro@email.com', nota: 4.1 },
  { id: 9, nombre: 'Iván', apellido: 'Delgado', correo: 'delgado.ivan@email.com', nota: 8.2 },
  { id: 10, nombre: 'Julia', apellido: 'Ortega', correo: 'j.ortega.msn@email.com', nota: 9.7 },
  { id: 11, nombre: 'Kevin', apellido: 'Blanca', correo: 'k.blanca88@email.com', nota: 5 },
  { id: 12, nombre: 'Laura', apellido: 'Méndez', correo: 'laura.mendez@email.com', nota: 8.9 },
  { id: 13, nombre: 'Mario', apellido: 'Silva', correo: 'silva.mario@email.com', nota: 7.5 },
  { id: 14, nombre: 'Natalia', apellido: 'Ríos', correo: 'n.rios.academia@email.com', nota: 9.3 },
  { id: 15, nombre: 'Oscar', apellido: 'Peña', correo: 'oscar.pena@email.com', nota: 3.5 },
  { id: 16, nombre: 'Patricia', apellido: 'Luna', correo: 'p.luna.vance@email.com', nota: 8.6 },
  { id: 17, nombre: 'Quique', apellido: 'Jara', correo: 'quique.jara@email.com', nota: 7 },
  { id: 18, nombre: 'Rosa', apellido: 'Valdés', correo: 'r.valdes.g@email.com', nota: 9.4 },
  { id: 19, nombre: 'Sergio', apellido: 'Pardo', correo: 'sergio.pardo@email.com', nota: 6.8 },
  { id: 20, nombre: 'Teresa', apellido: 'Vega', correo: 't.vega.solis@email.com', nota: 9 }
];

// GET ALL - Obtener todos los estudiantes
app.get('/api/estudiantes', (req, res) => {
  res.status(200).json({
    mensaje: 'Lista de estudiantes obtenida correctamente',
    total: alumnos.length,
    alumnos: alumnos
  });
});

app.listen(PORT, () => {
  console.info(`El servidor está corriendo en http://localhost:${PORT}`);
});




// GET by ID /api/estudiantes
// Devuelve un alumno especifico por su ID
app.get('/api/estudiantes/:id', (req, res) => {
  const id = Number(req.params.id);

  const alumnoEncontrado = alumnos.find((alumno) => alumno.id === id);

  if (!alumnoEncontrado) {
    return res.status(404).json({
      mensaje: `No se encontró ningún estudiante con el id ${id}`
    });
  }

  res.status(200).json({
    mensaje: 'Estudiante encontrado correctamente',
    alumno: alumnoEncontrado
  });
});




// POST /api/estudiantes

// Registrar un nuevo estudiante
app.post('/api/estudiantes', (req, res) => {
  if (
    req.body === undefined ||
    req.body.nombre === undefined ||
    req.body.apellido === undefined ||
    req.body.correo === undefined ||
    req.body.nota === undefined
  ) {
    return res.status(400).json({
      error: 'Todos los campos son requeridos: nombre, apellido, correo, nota',
    });
  }

  const { nombre, apellido, correo, nota } = req.body;

  const nuevoAlumno = {
    id: idActual++,
    nombre,
    apellido,
    correo,
    nota,
  };

  alumnos.push(nuevoAlumno);

  res.status(201).json({
    message: 'Estudiante registrado exitosamente',
    alumno: nuevoAlumno,
  });
});



// PATCH /api/estudiantes/:id
// Actualiza solo los campos enviados en el body, los demas se mantienen igual
app.patch('/api/estudiantes/:id', (req, res) => {
  const id = Number(req.params.id);

  const alumnoEncontrado = alumnos.find((alumno) => alumno.id === id);

  if (alumnoEncontrado === undefined) {
    return res.status(404).json({
      error: `No se encontró ningún estudiante con el id ${id}`,
    });
  }

  const { nombre, apellido, correo, nota } = req.body;

  if (
    nombre === undefined &&
    apellido === undefined &&
    correo === undefined &&
    nota === undefined
  ) {
    return res.status(400).json({
      error: 'Debe enviar al menos un campo para actualizar: nombre, apellido, correo o nota',
    });
  }

  if (nombre !== undefined) {
    alumnoEncontrado.nombre = nombre;
  }

  if (apellido !== undefined) {
    alumnoEncontrado.apellido = apellido;
  }

  if (correo !== undefined) {
    alumnoEncontrado.correo = correo;
  }

  if (nota !== undefined) {
    alumnoEncontrado.nota = nota;
  }

  res.status(200).json({
    message: 'Estudiante actualizado parcialmente',
    alumno: alumnoEncontrado,
  });
});


// PUT /api/estudiantes/:id
// Reemplaza todos los datos de un alumno, requiere todos los campos

app.put('/api/estudiantes/:id', (req, res) => {
  const id = Number(req.params.id);

  const indiceAlumno = alumnos.findIndex((alumno) => alumno.id === id);

  if (indiceAlumno === -1) {
    return res.status(404).json({
      error: `No se encontró ningún estudiante con el id ${id}`,
    });
  }

  if (
    req.body === undefined ||
    req.body.nombre === undefined ||
    req.body.apellido === undefined ||
    req.body.correo === undefined ||
    req.body.nota === undefined
  ) {
    return res.status(400).json({
      error: 'Todos los campos son requeridos: nombre, apellido, correo, nota',
    });
  }

  const { nombre, apellido, correo, nota } = req.body;

  const alumnoActualizado = {
    id,
    nombre,
    apellido,
    correo,
    nota,
  };

  alumnos[indiceAlumno] = alumnoActualizado;

  res.status(200).json({
    message: 'Estudiante actualizado completamente',
    alumno: alumnoActualizado,
  });
});



// DELETE /api/estudiantes/:id
// Elimina un alumno por su id
app.delete('/api/estudiantes/:id', (req, res) => {
  const id = Number(req.params.id);

  const indiceAlumno = alumnos.findIndex((alumno) => alumno.id === id);

  if (indiceAlumno === -1) {
    return res.status(404).json({
      error: `No se encontró ningún estudiante con el id ${id}`,
    });
  }

  const alumnoEliminado = alumnos.splice(indiceAlumno, 1);

  res.status(200).json({
    message: 'Estudiante eliminado correctamente',
    alumno: alumnoEliminado[0],
  });
});