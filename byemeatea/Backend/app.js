import express from "express"
import dotenv from "dotenv"
import cors from "cors"
import userLogin from "./Controller/userAuth.js"
const app = express()
dotenv.config()
const PORT = process.env.PORT


app.use(cors({
    origin:"http://localhost:3000",
    methods:["GET","POST"],
    allowedHeaders:['Content-Type,Authorization']
}))

app.use(express.json())

app.get("/",(req,res)=>{
    return res.json({msg:"Welcome to the v1 of BuymeaLatte"})
})

app.use("/v1/users",userLogin)


app.listen(PORT , ()=>{
    console.log(`Server is running on the port number ${PORT}`)
})