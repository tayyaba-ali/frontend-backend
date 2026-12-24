import { Router } from "express";


import { registerUser } from "../controllers/usercontroller.js";

const router = Router()

router.post("/signup",registerUser)



export default router