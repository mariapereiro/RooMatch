import express from 'express';
import verificarToken from '../midleware/verificaToken.js';
import {consultarGastos, consultarReparto, crearGasto, modificarGasto, pagarCuotaUsuario, eliminarGasto} from '../controllers/reparto_gastos.controller.js';

const router = express.Router();

router.get('/', verificarToken, consultarGastos);

router.get('/reparto', verificarToken, consultarReparto);

router.post('/', verificarToken, crearGasto);

router.put('/:id_gasto_compartido', verificarToken, modificarGasto);

router.put('/pagar-cuota', verificarToken, pagarCuotaUsuario);

router.delete('/:id_gasto_compartido', verificarToken, eliminarGasto);

export default router;