import { Router } from "express";


import { createPost} from "../controllers/postcontroller.js";

const router = Router()

router.post("/create",createPost)




export default router