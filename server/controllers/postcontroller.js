
import User from "../schema/User.js"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import dotenv from "dotenv"
dotenv.config()


const createPost = ()=>{
    console.log("post created")
}

export {createPost}
