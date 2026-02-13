import express from 'express';
import { login, logout, refreshToken, register } from '../controller/auth.controller.js';

const authRouter = express.Router();

authRouter.post('/register', register);
authRouter.post('/login', login);
authRouter.post('/refresh-token', refreshToken );
authRouter.post('/logout', logout);



export default authRouter;