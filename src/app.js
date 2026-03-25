import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import authRoutes from './routes/auth.routes.js';
import projectRoutes from './routes/project.routes.js';
import skillRoutes from './routes/skills.routes.js';
import contactRoutes from './routes/contact.routes.js';

const app = express();

app.use(cors());
app.use(helmet());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/skills', skillRoutes);
app.use('/api/contact', contactRoutes);

app.get('/', (req, res) => {
    res.json({ message: 'api funcionando' });
});

export default app;

//hazme una explicacion de como funciona el app.js:
//1.se importa express para poder crear la aplicacion
//2.se importa cors para poder permitir peticiones desde diferentes origenes
//3.se importa helmet para poder proteger la aplicacion
//4.se importa authRoutes para poder manejar las rutas de autenticacion
//5.se importa projectRoutes para poder manejar las rutas de proyectos
//6.se crea la aplicacion
//7.se configura cors
//8.se configura helmet
//9.se configura express para que pueda manejar peticiones json
//10.se configuran las rutas
//11.se configura la ruta raiz
//12.se exporta la aplicacion