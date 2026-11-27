import {Project} from './project.js'
import { verifyToken,authorizeRoles } from './auth.js';
import jwt from 'jsonwebtoken';
import 'dotenv/config';
import express from 'express';
import mongoose from 'mongoose';
import {User} from './User.js';
import bcrypt from 'bcrypt';
const port =5000;

const app =express();

app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
.then(()=> console.log("MongoDB connected"))

.catch((err)=>console.log('Error:',err.message))

app.post('/api/register',async(req,res)=>{

    try{
           const {user_name,age,password}=req.body;

           if(typeof password !== 'string' || password.length < 6){
            return res.status(400).send({msg:"password must be at least 6 characters"})
           }

           const hasedPassword = await bcrypt.hash(password,10);

           const user= await User.create({user_name,age,password:hasedPassword})

           return res.status(201).send({_id:user._id, user_name:user.user_name,role:user.role}) 
    }

    catch(err){
         console.log(err.message);

        return res.status(400).send({msg:err.message})     
    }
});

app.post('/api/login',async (req,res)=>{
    try{
           const {user_name,password}=req.body;
           if(typeof user_name !== 'string' || typeof password !== 'string'){
            res.status(400).send({msg:" user_name and password are required"})
           }  
           
           const user = await User.findOne({user_name}).select('+password');

           if(!user){
            return res.status(401).send({msg:"Invalid user_name or password"})
           }

           const isMatch=await bcrypt.compare(password,user.password)

           if(!isMatch){
                        return res.status(401).send({ msg: "Invalid user_name or password" });
           }

           const token = jwt.sign({id:user._id.toString(),role:user.role},process.env.JWT_SECRET, {expiresIn:'30m'})
            return res.send({msg:"Login successful",token})
    }
    catch(err){
         console.log(err.message);

         return res.status(500).send({msg:'server error'})
         
    }
});


app.get('/profile', verifyToken, async (req,res)=>{


    try{
           const user = await User.findById(req.user.id)

           if(!user){
            res.status(404).send({msg:"user not found"})
           }
           res.send(user)
    }

    catch(err){
        console.log(err.message);

        return res.status(500).send({msg:"server error"})
        
    }
});

app.get('/manager',verifyToken,authorizeRoles('manager'), (req,res)=>{
    res.send({msg:`welcome manager, your id is: ${req.user.id}`})
});

app.post('/project',verifyToken,authorizeRoles('manager','employee'), async(req,res)=>{
    try{
         const {title,description,status}=req.body;
         const project = await Project.create({
            title,
            description,
            status,
            createdBy:req.user.id
         });

         res.status(200).send(project)
    }

    catch(err){
        console.log(err.message);

        res.status(400).send({msg:err.message})
        
    }
});

app.get('/project',verifyToken,async(req,res)=>{
   
    try{
           const projects = await Project.find()
           .populate('createdBy','user_name')
           .sort({createdAt:-1})

           res.send(projects)
    }

    catch(err){
        console.log(err.message);
        res.status(500).send({msg:"server error"})
        
    }
});


app.delete('/project/:id',verifyToken,authorizeRoles('manager'),async(req,res)=>{
    try{
        const project= await Project.findByIdAndDelete(req.params.id)

        if(!project){
           return res.send(404).send({msg:'project not found'})
        }

        res.send({msg:'Project deleted',project})
    }

    catch(err){
        console.log(err.message);

        res.status(400).send({msg:"Invalid id"})
        
    }
})

app.listen(port,()=>{
    console.log(`server is running in port ${port}`);
    
});
