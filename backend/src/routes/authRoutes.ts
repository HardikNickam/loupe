import express from "express"
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"
import prisma from "../prismaClient.ts"

const router = express.Router()
router.post("/register",async(req,res)=>{
    const {email, password,name} = req.body
    if (!email || !password || password.length<8 ){
        return res.status(400).json({message:"Invalid email or password"})
    }

    try{
        const passwordHash = await bcrypt.hash(password,10)
        const user =  await prisma.user.create({
            data:{email:email.toLowerCase(), passwordHash,name:name || email},
            select:{id:true,email:true,name:true},
        })
        res.status(201).json(user);

    }catch(err:any){
        if (err.code === "P2002") {
      return res.status(409).json({ error: "that email is already registered" });
    }
    console.log(err);
    res.status(500).json({ error: "something went wrong" });
  }
});


router.post("/login",async(req,res)=>{
    const {email,password} = req.body
    try{
        const user = await prisma.user.findUnique({
            where:{email:(email || "").toLowerCase() },
        })
        if( !user || !password){
        return res.status(401).json({message:"invalid email or password"})
    }
    const token = jwt.sign({id:user.id},process.env.JWT_SECRET,{expiresIn:"5h"})
    res.json({token,user:{id:user.id,email:user.email,name:user.name}})
    }
    catch(err){
        console.log(err)
        res.status(500).json({error:"something went wrong"});
    }
    
})

export default router