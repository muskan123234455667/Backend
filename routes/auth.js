const express=require("express");
const router=express.Router();
const db =require("../db");
const jwt=require("jsonwebtoken");
const bcrypt=require("bcrypt");


router.post("/register",async(req,res)=>
{
    const{email,password}=req.body;
    const hasedPassword=await bcrypt.hash(password,10);
    const sql="INSERT INTO users (email,password) VALUES (?,?)";
    db.query(sql,[email,hasedPassword],(err,result)=>
    {
        if(err){
            return res.status(400).json({message:"User already exists"});
        }
        res.status(201).json({message:"User registered successfully"});
    }); 
});

router.post("/login",async(req,res)=>
{
    const{email,password}=req.body;
    const sql="SELECT * FROM users WHERE email=?";
    db.query(sql,[email],async(err,result)=>{
        if(err || result.length===0){
            return res.status(400).json({message:"Invalid email or password"});
        }
        const validPassword=await bcrypt.compare(password,result[0].password);
        if(!validPassword){
            return res.status(400).json({message:"Invalid email or password"});
        }
        const token=jwt.sign({id:result[0].id,email:result[0].email},"secretkey",{expiresIn:"1h"});
        res.json({message:"Login successful",token:token});
    });
});
module.exports=router;  