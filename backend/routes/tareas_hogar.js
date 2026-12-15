import express from 'express';
import {crearTarea, consultarTareas, actualizarTarea, eliminarTarea} from '../controllers/tareas_hogar.controller.js';

const router = express.Router();

router.get('/', consultarTareas);

router.post('/', crearTarea);

router.put('/', actualizarTarea);

router.delete('/:id_tarea', eliminarTarea);

export default router;