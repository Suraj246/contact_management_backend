import cors from 'cors'
import express from 'express'
import mongoose from 'mongoose'
import userRouter from './router/userRouter.js'
import dotenv from 'dotenv'

const port = 5000
dotenv.config({ path: "./config.env" });

const app = express()
app.use(cors())
app.use(express.json())

mongoose.connect(process.env.DATABASE)
    .then(() => console.log("database connected successfully"))
    .catch((err) => console.log("database error", err))


app.use('/user', userRouter)

app.listen(port, () => {
    console.log("server is running on http://localhost:" + port)
})