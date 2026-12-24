
import express from 'express';
import connectDB from './config/db.js';
import userRoutes from "./routes/userRoutes.js"
const app = express()
const port = 5000

import dns from 'node:dns';
dns.setServers(['8.8.8.8', '1.1.1.1']);


connectDB()

app.use(express.json())
app.use("/auth",userRoutes)

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})