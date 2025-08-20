import express from "express";
import cors from "cors"
import dotenv from "dotenv"
dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.get('/get', (req, res)=>{
    res.send('Halo!');
})

app.listen(process.env.PORT, ()=>{
    console.log(`http://localhost:${process.env.PORT}`)
})