import jwt from  'jsonwebtoken';


export const verifyToken= (req,res,next)=>{
    
   const authHeader = req.headers.authorization;

   if(!authHeader || !authHeader.startsWith('Bearer')){
    res.status(401).send({msg:"Token is missing"})
   }

   const token = authHeader.split(' ') [1];


    try{
           const decoded = jwt.verify(token,process.env.JWT_SECRET)

           req.user= decoded;
           next()
    }
    catch(err){
                if(err.name==='TokenExpiredError'){
                    res.status(401).send({msg:"Token is expired please login again"})
                }

                return res.status(401).send({msg:"Invalid Token"})
    }
}

export const authorizeRoles = (...allowedRoles)=>{
    return (req,res,next)=>{
        if(!req.user){
            return res.status(401).send({msg:"Not authenticated"})
        }

        if(!allowedRoles.includes(req.user.role)){
            return res.status(403).send({msg:'Access denied: You do not have permission'})
        }

        next();
    }
}