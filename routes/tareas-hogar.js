import express from 'express';
const app=express();
const router = express.Router();


router.get('/rooMatch/tareas-hogar', (req, res) => {
    return res.send("Ruta de tareas del hogar")
})

router.get('/rooMatch/tareas-hogar', (req, res) => {
    return res.send("Ruta de formulario añadir tarea")
})

router.post('/rooMatch/tareas-hogar', (req, res) => {
    return res.send("Ruta de añadir tarea")
})

router.put('/rooMatch/tareas-hogar', (req, res) => {
    return res.send("Ruta de modificar tarea")
})

router.delete('/rooMatch/tareas-hogar', (req, res) => {
    return res.send("Ruta de eliminar tarea")
})
