import mongoose from 'mongoose';


 const projectSchema = new mongoose.Schema(
    {
        title:{type:String,required:true,minLength:3,maxLength:50},
        description:{type:String,default:''},
        status:{type:String,enum:['pending','in-progress','completed'], default:'pending'},
        createdBy:{type:mongoose.Schema.Types.ObjectId,
            ref:'User', required:true
        }
    },
    { timestamps:true}
)


export const Project= mongoose.model('Project',projectSchema)