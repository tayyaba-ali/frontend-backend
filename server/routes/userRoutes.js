import { Router } from "express";


import { registerUser ,loginUser} from "../controllers/usercontroller.js";

const router = Router()

router.post("/signup",registerUser)
router.post("/login",loginUser)




export default router