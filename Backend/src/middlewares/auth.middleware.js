
const userModel = require("../models/user.model");
const jwt = require("jsonwebtoken");
const blackListModel = require("../models/blackListModel");
const redis = require("../config/cache");


async function authUser(req,res,next){
    const token=req.cookies.token;

    if(!token){
        return res.status(401).json({
            message:"Token not provided"
        })
    }

    // const blackListToken=await blackListModel.findOne({token})

    const blackListToken=await redis.get(token);

    if(blackListToken){
        res.status(401).json({
            message:"Token is Invalid"
        })
    }

    try{
        const decoded=jwt.verify(
            token,
            process.env.JWT_SECRET,
        )
        req.user=decoded;
        next();
    }catch(err){
        return res.status(401).json({
            message:"Invalid token"
        })
    }

}

module.exports={authUser};

