import jwt from "jsonwebtoken";
import prisma from "../prismaClient.ts";
export default async function authMiddleware(req:any,res:any,next:any){
    const header = req.headers["authorization"] || "";
    const token = header.startsWith("Bearer ") ? header.slice(7) : header;
    if(!token){
        return res.status(404).json({error:"nyou must log in "})
    }
    try{
        const decoded = jwt.verify(token,process.env.JWT_SECRET);
        const user = await prisma.user.findUnique({
            where:{id:decoded.id},
            select:{id:true,email:true,name:true}
        })
        if(!user){
            return res.status(404).json({error:"user not found"})
        }
        req.user = user;
        next();
    }catch(err:any){
        res.status(401).json({error:"invalid token"})
    }

}   