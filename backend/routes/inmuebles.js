import express from 'express';
import verificarToken from '../midleware/verificaToken';

const router = express.Router();

//busqueda
router.get('/buscar/:tipoInmueble' );

router.get('/buscar/:tipoInmueble/:provincia' );

router.get('/buscar/:tipoInmueble/:provincia/:zona' )

//vendedor
router.post('/', verificarToken );

router.get('/mis-inmuebles', verificarToken );

router.put('/:id_inmueble', verificarToken );

router.delete('/:id_inmueble', verificarToken );


//detalles
router.get('/:id_inmueble', verificarToken );

export default router;