import express from 'express'
import dotenv from 'dotenv'
import cookieParser from 'cookie-parser'
import cors from 'cors'
import authRoutes from './routes/auth.route.js'

dotenv.config()

const app = express()

const PORT = process.env.PORT || 5000

app.use(cors({
    credentials: true,
    origin: process.env.CLIENT_URL || 'http://localhost:5173'
}))

app.use(express.json())
app.use(cookieParser())

app.use('/api/auth', authRoutes)
 
app.listen(PORT,()=>{
    console.log(`server is running on port ${PORT}`)
})