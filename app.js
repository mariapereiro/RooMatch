let PORT = 4004;
const PUBLICA = 'publica';


//Importar js de cada endpoint

//HOME
import home from './routes/home';
app.use("/home", home);


//Busqueda de multizona
import multizona from './routes/multizona';
app.use("/multizona", multizona);





import helmet from 'helmet';
app.use(helmet());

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
