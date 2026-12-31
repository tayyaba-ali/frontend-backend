
import express from 'express';
import connectDB from './config/db.js';
import userRoutes from "./routes/userRoutes.js"
import userPosts from "./routes/userPosts.js"
import cors from "cors"
import auth from './middleware/auth.js';
import helmet from "helmet"
const app = express()
const port = 5000


import dns from 'node:dns';
dns.setServers(['8.8.8.8', '1.1.1.1']);


connectDB()

app.use(helmet())

app.use(cors(
    [
        "http://localhost:5173/",
        "http://localhost:3000/",
    ]
))




app.use(express.json())
app.use("/auth", userRoutes)

// protected route  with using middleware
app.use("/post",auth, userPosts)
// /auth/signup
// /auth/login
// /auth/logout

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})