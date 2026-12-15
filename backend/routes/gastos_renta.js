import express from 'express';
import verificarToken from '../midleware/verificaToken.js';
import {crearGasto, modificarGasto, eliminarGasto, consultarGastos, consultarReparto, pagarCuotaUsuario} from '../controllers/reparto_gastos.controller.js';

const router = express.Router();

router.get('/reparto', verificarToken, consultarReparto);

router.get('/', verificarToken, consultarGastos);

router.post('/', verificarToken, crearGasto);

router.put('/', verificarToken, modificarGasto);

router.put('/pagar-cuota', verificarToken, pagarCuotaUsuario);

router.delete('/:id_gasto_compartido', verificarToken, eliminarGasto);

export default router;