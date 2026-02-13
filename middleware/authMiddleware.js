import jwt from 'jsonwebtoken';
export const authToken = (req, res, next) =>{
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(" ")[1];

    if(!token) return res.status(401).json({message:"Token is missing"});

    jwt.verify(token, process.env.SECRET_KEY, (err, decoded)=>{
        if(err) return res.status(401).json({message:"Invalid Token", err:err});
        req.user= decoded;
        next();
    })
}