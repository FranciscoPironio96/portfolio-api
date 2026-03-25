import jwt from 'jsonwebtoken';

const authMiddleware = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) return res.status(401).json({ error: 'Token requerido' });

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch (error) {
        res.status(401).json({ error: 'Token inválido' });
    }
};

export default authMiddleware;

//hazme una explicacion de como funciona el authMiddleware:
//1.se importa jwt para poder verificar el token
//2.se define la funcion authMiddleware que recibe req, res y next
//3.se obtiene el token del header de la peticion
//4.se verifica que el token sea valido
//5.si el token es valido, se agrega el usuario a la peticion
//6.si el token es invalido, se retorna un error