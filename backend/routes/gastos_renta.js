import express from 'express';
import {crearGasto, modificarGasto, eliminarGasto, consultarGastos, consultarReparto, pagarCuotaUsuario} from '../controllers/reparto_gastos.controller.js';

const router = express.Router();

router.get('/reparto', consultarReparto);

router.get('/', consultarGastos);

router.post('/', crearGasto);

router.put('/', modificarGasto);

router.put('/pagar-cuota', pagarCuotaUsuario);

router.delete('/:id_gasto_compartido', eliminarGasto);

export default router;