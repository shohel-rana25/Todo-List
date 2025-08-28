import express from 'express'
const app=express();
import dotenv from "dotenv"
import todoRoute from './routes/todoRoute.js'
import connectDB from './config/db.js';
import cors from "cors";


dotenv.config();
// middleware
app.use(cors);
app.use(express.json());

// routes
app.use("/api/todos", todoRoute);

connectDB();

app.get('/', (req, res)=>{
    res.send("hi i am shohel ")
})


const PORT=process.env.PORT || 2000;

app.listen(PORT, ()=>{
    console.log(`server is running ${PORT}`)
})