import express from 'express';
const app=express();
const router = express.Router();


router.get('/tareas-hogar', (req, res) => {
    return res.send("Ruta de tareas del hogar")
})

router.get('/tareas-hogar', (req, res) => {
    return res.send("Ruta de formulario añadir tarea")
})

router.post('/tareas-hogar', (req, res) => {
    return res.send("Ruta de añadir tarea")
})

router.put('/tareas-hogar', (req, res) => {
    return res.send("Ruta de modificar tarea")
})

router.delete('/tareas-hogar', (req, res) => {
    return res.send("Ruta de eliminar tarea")
})

export default router;