import express from 'express';

const router = express.Router();

import bcrypt from 'bcryptjs';

//Importar las funciones por separado
import usuario from '../bbdd/queries/usuarios.js';

router.get('/crear-cuenta', (req, res) => {
  return res.json({
    mensaje: 'Obtener datos iniciales para el formulario de creación de la cuenta'
  });
});


router.post('/crear-cuenta', async (req, res) => {

  //Añadir try catch
  // Comprobar campos obligatorios
  //Comprobar que el email ya existe
  //Hashear la contraseña
  //Insertar el usuario en la BBDD
  try {
    const { nombre, apellido1, apellido2, email, tipo_red_social, usuario_red_social, edad, genero, presupuesto_max, tipo_usuario, password } = req.body;
    
    //Comprobar campos obligatorios
    if(!nombre || !apellido1  || !apellido2 || !email || !tipo_red_social || !usuario_red_social ||
      !edad || !genero || !presupuesto_max || !tipo_usuario || !password){
      return res.status(400).send('Todos los campos deben estar rellenos');
    }

    //Verificar que el email exista
    const existeUsuario = await usuario.comprobarEmail(email);

    if (existeUsuario) {
      //Error
      return res.status(400).send('El email ya está en uso');
    }


    //Encriptar password
    const hashedPassword = await bcrypt.hash(password, 10);
    

    //Guardar usuario en la BBDD
    const passwordHasheada = hashedPassword;
    usuario.insertarDatosUsuario(nombre, apellido1, apellido2, email, tipo_red_social, usuario_red_social, edad, genero, presupuesto_max, tipo_usuario, passwordHasheada);

    res.status(201).send('Usuario registrado con éxito')

  } catch (error) {




  }


});

export default router;