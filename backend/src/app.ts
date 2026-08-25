import express from "express";
import authMiddleware from "./middleware/authMiddleware.ts";
import authRoutes from "./routes/authRoutes.ts";

const app = express();
app.use(express.json())

app.get("/health",(req,res)=>{
    res.json({status:"ok"});
})

app.use("/auth",authRoutes)
app.get("/me",authMiddleware,(req,res)=>{
    res.json(req.user)
})

export default app;