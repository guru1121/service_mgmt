import express from "express";
import authRouter from "./routes/auth.routes.js";
import dotenv from "dotenv"
import userRouter from "./routes/user.routes.js";
dotenv.config();

const port = process.env.PORT || 4000;
const app = express();

app.use(express.json());

app.get('/', (req, res)=>{
    res.status(200).json({"message": " hello world"});
});

app.use('/api', authRouter);
app.use('/', userRouter);

app.listen(port, ()=>{
    console.log(`app is listening at http://localhost:${port}/`)
});

