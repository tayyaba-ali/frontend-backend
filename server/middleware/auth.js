import jwt from "jsonwebtoken"
import dotenv from "dotenv"
dotenv.config()

const auth = async (req, res, next) => {
    try {
        const token = req.headers["authorization"]?.split(" ")[1]
        if (!token) {
            res.status(403).json({
                success: false,
                message: "No token provided"
            })
            return
        }

        console.log(token)

        const user = jwt.verify(token, process.env.JWT_SECRET)
     


        console.log(user)

        req.user = user
        next()
    }
    catch (error) {
        console.log(error)
        res.status(403).json({
            success: false,
            message: "Invalid token"
        })

    }

}
export default auth