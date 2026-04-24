import express from 'express';
import userRouter from './routes/user.routes.js';
import { authenticationMiddleware } from './middleware/auth.middleware.js';
import todoRouter from './routes/todo.routes.js';

const app = express();

const PORT = process.env.port ?? 8000;

app.use(express.json());
app.use(authenticationMiddleware);

app.get('/', (req, res) => {
    res.json({ status: `server is up and running ` });
});
app.use('/user', userRouter);
app.use('/todo',todoRouter);

app.listen(PORT, () => {
    console.log(`server is running on port ${PORT}`);
})
