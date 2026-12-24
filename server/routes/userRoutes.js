import { Router } from "express";


import { registerUser } from "../controllers/usercontroller.js";

const router = Router()

router.post("/adduser",registerUser)



export default router