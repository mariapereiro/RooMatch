import express from 'express'
import helmet from 'helmet'
app.use(helmet())

//puertos

app.listen(PORT, ()=>{
    console.log(`App running in port ${PORT}`);
});

const myLogger=(req,res,next) =>{
    console.log(`Logger: ${req.method} ${req.originalUrl}`)
    next();
};

app.use(myLogger);

app.use(express.static(PUBLICA));



//rutas


//inicio

app.get('/nebrIdealista',(req,res)=>{
    res.sent("Inicio de la página web")
});


//busqueda de multizona

app.get('/nebrIdealista/busqueda-multizona',(req,res)=>{
    res.sent("Ruta de busqueda en multizona")
})


//busqueda inmuebles

app.get('/nebrIdealista/alquiler-tipoInmueble',(req,res)=>{
    res.sent("Ruta de alquiler de tipo de inmueble")
})

app.get('/nebrIdealista/alquiler-tipoInmueble/provincia',(req,res)=>{
    res.sent("Ruta de alquiler de tipo de inmueble por provincia")
})

app.get('/nebrIdealista/alquiler-tipoInmueble/provincia/zona',(req,res)=>{
    res.sent("Ruta de alquiler de tipo de inmueble por provincia y zona")
})

app.get('/nebrIdealista/alquiler-tipoInmueble/provincia/zona/:categoria',(req,res)=>{
    res.sent("Ruta de alquiler de tipo de inmueble por provincia, zona y categoria")
})
//perfil

app.get('/nebrIdealista/perfil',(req,res)=>{
    res.sent("Ruta de perfil")
})

app.get('/nebrIdealista/perfil/megusta',(req,res)=>{
    res.sent("Ruta de perfil y sus me gustas")
})

app.post('/nebrIdealista/perfil/megusta',(req,res)=>{
    res.sent("Ruta de añadir un inmueble a tu perfil de me gustas")
})

app.put('/nebrIdealista/perfil',(req,res)=>{
    res.sent("Ruta de modificar perfil")
})

app.delete('/nebrIdealista/perfil/megusta/:idInmueble',(req,res)=>{
    res.sent("Ruta de perfil y sus me gustas")
})

//formularios

app.get('/nebrIdealista/perfil/formulario-companiero',(req,res)=>{
    res.sent("Ruta de formulario compañero")
})

app.get('/nebrIdealista/perfil/formulario-anunciante',(req,res)=>{
    res.sent("Ruta de formulario anunciante")
})

app.get('/nebrIdealista/perfil/formulario-buscador',(req,res)=>{
    res.sent("Ruta de formulario buscador")
})


// repartir gastos y renta
app.get('/nebrIdealista/repartir-gastos-renta', (req, res) => {
    res.send("Ruta de repartir gastos y renta")
})

app.get('/nebrIdealista/repartir-gastos-renta/aniadir-gasto', (req, res) => {
    res.send("Ruta de formulario añadir gasto")
})

app.post('/nebrIdealista/repartir-gastos-renta/aniadir-gasto', (req, res) => {
    res.send("Ruta de añadir gasto")
})

app.put('/nebrIdealista/repartir-gastos-renta/modificar-gasto', (req, res) => {
    res.send("Ruta de modificar gasto")
})

app.delete('/nebrIdealista/repartir-gastos-renta/eliminar-gasto', (req, res) => {
    res.send("Ruta de eliminar gasto")
})


// tareas del hogar
app.get('/nebrIdealista/tareas-hogar', (req, res) => {
    res.send("Ruta de tareas del hogar")
})

app.get('/nebrIdealista/tareas-hogar/aniadir-tarea', (req, res) => {
    res.send("Ruta de formulario añadir tarea")
})

app.post('/nebrIdealista/tareas-hogar/aniadir-tarea', (req, res) => {
    res.send("Ruta de añadir tarea")
})

app.put('/nebrIdealista/tareas-hogar/modificar-tarea', (req, res) => {
    res.send("Ruta de modificar tarea")
})

app.delete('/nebrIdealista/tareas-hogar/eliminar-tarea', (req, res) => {
    res.send("Ruta de eliminar tarea")
})


// valoraciones
app.post('/nebrIdealista/valoracion-de-inmuebles', (req, res) => {
    res.send("Ruta de valoración de inmuebles")
})

app.post('/nebrIdealista/valoracion-de-companiero-piso', (req, res) => {
    res.send("Ruta de valoración de compañero de piso")
})


// inmueble
app.get('/nebrIdealista/:id_inmueble', (req, res) => {
    res.send("Ruta de mostrar inmueble " + req.params.id_inmueble)
})

app.put('/nebrIdealista/:id_inmueble', (req, res) => {
    res.send("Ruta de modificar inmueble " + req.params.id_inmueble)
})

app.delete('/nebrIdealista/:id_inmueble', (req, res) => {
    res.send("Ruta de eliminar inmueble " + req.params.id_inmueble)
})



//Suscripcion

app.get('/nebrIdealista/suscripcion', (req, res) => {
  res.send('Muestra las mejores que tendrías con la suscripción')
});


app.post('/nebrIdealista/suscripcion',(req, res) => {
  res.send('Compras la suscripción')
})

app.delete('/nebrIdealista/suscripcion',(req, res) => {
  res.send('Cancelar la suscripción')
})


//Incidencias
app.get('/nebrIdealista/incidencias', (req, res) => {
  res.send('Muestra las incidencias de los usuarios')
});

app.post('/nebrIdealista/incidencias', (req, res) => {
  res.send('Creas una incidencia')
});

app.delete('/nebrIdealista/incidencias', (req, res) => {
  res.send('Borrar una incidencia')
});

//Inicio de sesión
app.get('/nebrIdealista/login', (req, res) => {
  res.send('Muestra el formulario de inicio de sesión')
});

app.post('/nebrIdealista/login', (req, res) => {
  res.send('Envía el formulario con los datos para iniciar sesión')
});

//Crear cuenta
app.get('/nebrIdealista/crear-cuenta', (req, res) => {
  res.send('Muestra el formulario para crear una cuenta')
});

app.post('/nebrIdealista/crear-cuenta', (req, res) => {
  res.send('Envía el formulario con los datos para crear una cuenta')
});
