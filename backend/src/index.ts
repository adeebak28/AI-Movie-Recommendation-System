import express from 'express';
import 'dotenv/config';
import cors from 'cors';
import {recommendRouter} from './routes/recommended.routes.js';

const app = express();

app.use(cors({ origin: process.env.FRONTEND_URL || 'http://localhost:3000' }));
app.use(express.json());

app.get('/health' , (_req , res) => {
    res.json({status : "ok"})
})

app.use('/api/recommend' , recommendRouter);

const PORT = process.env.PORT || 9000;

app.listen(PORT , () => {
    console.log(`Backend is running on PORT ${PORT}`)
});