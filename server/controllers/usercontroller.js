
import User from "../schema/User.js"
import bcrypt from "bcrypt"


const getStudents = async (req, res) => {
    try {

        const students = await Student.find({ name: "Tayyaba" })
        console.log(students)

        res.status(200).json({
            success: true,
            message: "Users fetched successfully",
            users: students

        })
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: "Internal server error",
        })
    }
}

const registerUser = async (req, res) => {


    try {
console.log(req.body)
        const { userName, userEmail, userPassword } = req.body
        const salt = await bcrypt.genSalt(10)
        const password = await bcrypt.hash(userPassword, salt)
        console.log(password)

        const user = await User.create({
            name: userName,
            email: userEmail,

            password
        })
        console.log(user)
        res.status(201).json({
            success: true,
            message: "User created successfully",
            user
        })
    }
    catch (error) {
        console.log(error)
        res.status(500).json({
            success: false,
            message: "Internal server error",
        })
    }
}


const deleteStudent = async (req, res) => {

    try {
        const deletedData = await Student.deleteMany({
            course: "web"
        })
        console.log(deletedData)
        res.status(200).json({
            success: true,
            message: "User deleted successfully",

        })
    }
    catch (error) {
        console.log(error)
        res.status(500).json({
            success: false,
            message: "Internal server error",
        })
    }
}


const updateStudent = async (req, res) => {

    try {


        const updatedStu = await Student.updateMany({
            age: 25
        }, {
            age: 20
        })

        console.log(updatedStu)

        res.status(200).json({
            success: true,
            message: "User updated successfully",
            updatedStu
        })
    }
    catch (error) {
        console.log(error)
        res.status(500).json({
            success: false,
            message: "Internal server error",
        })
    }
}


export { registerUser, updateStudent, deleteStudent, getStudents }