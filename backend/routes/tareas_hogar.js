import express from 'express';
import verificarToken from '../midleware/verificaToken.js';
import {crearTarea, consultarTareas, actualizarTarea, eliminarTarea} from '../controllers/tareas_hogar.controller.js';

const router = express.Router();

router.get('/', verificarToken, consultarTareas);

router.post('/', verificarToken, crearTarea);

router.put('/', verificarToken, actualizarTarea);

router.delete('/:id_tarea', verificarToken, eliminarTarea);

export default router;