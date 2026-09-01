import express from "express"
import cors from "cors"
import { connectDB } from "./config/db.js"
import productRouter from "./routes/productRoute.js"
import userRouter from "./routes/userRoute.js"
import appointmentRouter from './routes/appointmentRoute.js'; 
import adminEmailsRoute from './routes/adminEmail.js'
import 'dotenv/config'


// app config
const app=express()
const port =4000

//middleware
app.use(express.json())
app.use(cors())

//db connection
connectDB();
//api endpoints
app.use("/api/product",productRouter)
app.use("/images",express.static('uploads'))//mounting the folder
app.use("/api/user",userRouter)
app.use('/api/appointment', appointmentRouter);


app.use('/api', adminEmailsRoute);

app.get("/",(req,res)=>{
    res.send("API Working")
})

app.listen(port,()=>{
    console.log(`Server Stared on http://localhost:${port}`)
})



// other middleware and routes

