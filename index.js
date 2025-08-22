import express from "express";
import cors from "cors"
import dotenv from "dotenv"
import axios from "axios";
dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.get('/get', (req, res) => {
    res.send('Halo!');
})

app.get('/keep-alive', (req, res) => {
    res.json({
        success: true
    })
})

if (process.env.RENDER_URL) {
    setInterval(async () => {
        try {
            const { data } = await axios.get(`https://deployment-testing-789q.onrender.com/keep-alive`);
            // console.log(data.success);
        } catch (e) {
            console.error("Keep-alive ping failed!", e.message);
        }
    }, 1000*14*60)
}

app.listen(process.env.PORT, () => {
    console.log(`http://localhost:${process.env.PORT}`)
})