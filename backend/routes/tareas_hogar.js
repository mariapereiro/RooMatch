import express from 'express';

const router = express.Router();


router.get('', (req, res) => {
    return res.json({
        mensaje: "Listar las tareas del hogar asignadas y pendientes del piso"
    })
})

router.post('', (req, res) => {
    return res.json({
        mensaje: "Crear y asignar una nueva tarea del hogar"
    })
})

router.put('', (req, res) => {
    return res.json({
        mensaje: "Actualizar estado, responsable o detalle de una tarea del hogar"
    })
})

router.delete('', (req, res) => {
    return res.json({
        mensaje: "Eliminar una tarea del hogar registradaa"
    })
})

export default router;