
//Comprobar que estas logueado
//Si la página no existe

import jwt from 'jsonwebtoken';


function verificarToken(req, res, next) {
  //Obtener el token de la cookie
  const token = req.cookies.token;

  //Comprobar que existe token
  if (!token) {
    return res.status(401).json({ mensaje: 'Acceso denegado. Necesitas iniciar sesión' })
  };

  try {
    //verificar token
    const verificar = jwt.verify(token, process.env.TOKEN_SECRET);

    //Guardar datos usuario
    req.usuario = verificar;

    next();

  } catch (error) {
    return res.status(400).json({ mensaje: 'Token inválido' })
  }
}



export default verificarToken;
