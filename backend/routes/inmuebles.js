import express from 'express';
import verificarToken from '../midleware/verificaToken';

import { crearInmueble, consultarMisInmuebles, modificarInmueble, eliminarInmueble, consultarDetalles, buscarInmueble } from '../controllers/inmueble.controller';

const router = express.Router();


//busqueda
router.get('/buscar/:tipoInmueble', buscarInmueble );

router.get('/buscar/:tipoInmueble/:provincia', buscarInmueble );

router.get('/buscar/:tipoInmueble/:provincia/:zona', buscarInmueble )

//vendedor
router.post('/', verificarToken, crearInmueble );

router.get('/mis-inmuebles', verificarToken, consultarMisInmuebles );

router.put('/:id_inmueble', verificarToken, modificarInmueble );

router.delete('/:id_inmueble', verificarToken, eliminarInmueble );


//detalles
router.get('/:id_inmueble', verificarToken, consultarDetalles );

export default router;