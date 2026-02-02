import jwt from "jsonwebtoken"
import dotenv from "dotenv"
dotenv.config()
const secret = process.env.JWT_SECRET_KEY
import express from "express"
const router = express.Router()
import zod from "zod"
import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

const effectiveUserEntry = zod.object({
    username:zod.string().min(5),
    password:zod.string().min(5),
    walletAddress: zod.string()
})

router.post("/createUser" , async(req,res)=>{
    console.log("User is inside the create user")
    let {success} = effectiveUserEntry.safeParse(req.body)
    if(!success) return res.json({
        msg:`Your data is not in proper format try to create it in a proper format the username length should be greater than 5 || password length should equal to or greater than 8`
    })

    
    try{
    

    let userChecker = await prisma.user.findFirst({
        where:{
            username:req.body.username
        }
    })

    if(userChecker) return res.json({msg:"User with this email already exist here || try to add a new user"})

    let {username , password , walletAddress} = req.body
    
    
      let userData = await prisma.user.create({
         data:{
            username,
            password,
            walletAddress
         }
      })
      
      // now we are going to give the jwt
      let userId = userData.id
      console.log("The id of the user is : " + userId)
      let createToken = jwt.sign({userId} , secret)
      console.log("User created")
      res.json({
        token:createToken,
        msg :"Successfully created the token"
      })
    }

    catch(error){
        res.json({msg:"Something went wrong in the catch system " + error})
    }

})



router.post("/getbackuser" , async(req,res)=>{
    let {success} = effectiveUserEntry.safeParse(req.body)
    if(!success) return res.json({msg:`Your data is not in proper format try to create it in a proper format the username length should be greater than 5 || password length should equal to or greater than 8`})
    // now we are going to check that kahin ye user already to present nahi hai na


    try{
    let userChecker = await prisma.user.findFirst({
        where:{
            username:req.body.username
        }
    })

    if(!userChecker) return res.json({msg:"User with this email don't exist || Please try to again add the email"})
    if(userChecker.password !== req.body.password) return res.json({msg : "The password which you added is incorrect"})
    
    
    else{
        // now we are going to give the jwt
        let userId = userChecker.id
        let createToken = jwt.sign({userId} , secret)
        res.json({
            token:createToken,
            msg :"Successfully created the token"
        })
        }
    }

    catch(error){
        res.json({msg:"Something went wrong in the catch system " + error})
    }

})


// Finding the user

let findUser = zod.object({
    id : zod.string()
})

router.get("/finduser/:id",async(req,res)=>{
    console.log("Finding the user")
    console.log("The user id is : " + req.params.id)
    let {success} = findUser.safeParse(req.params)
    if(!success){
        console.log("Inside the zod auth ")
        return res.json({msg:"User id is not up to the mark"})
    }
    let userid = req.params.id
    try{
        console.log("Entered")
        let findUserindatabase = await prisma.user.findFirst({
        where:{
            id:userid
        }
    })
    console.log("Passed the finding Entered")
    if(findUserindatabase){
        console.log("User founded")
        return res.json({msg:"User is available",found:true,walletAddress:findUserindatabase.walletAddress,username:findUserindatabase.username})
    }
    else{
        console.log("Unable to find the user")
        return res.json({msg:"User is available",found:true})
    }
    }

    catch(error){
        console.log("Something went wrong while creating the user " + error)
        return res.json({msg:"Something went wrong while creating the user",found:false})
    }


})


export default router