const users =require('../Models/userModel')
const jwt =require('jsonwebtoken')

exports.register=async (req,res)=>{
    const {username,email,password}=req.body
    console.log("inside register request");

   try{
        // check email already exist 
        const existingUser = await users.findOne({email})
        console.log(existingUser);

        if(existingUser){
            res.status(406).json("user already exist ! please login again")
        }
        else{
                //add user to db
                const newUser = new  users({
                    username,email,password,profile:"",link:""
                })
                await newUser.save()
                res.status(200).json(newUser)
            }
    }
    catch(err){
        res.status(401).json(err)
        }
    //console.log(username,email,password);
    

}


exports.login = async (req,res)=>{
    const {email,password}=req.body
    console.log("inside login request");

   try{
        // check email,password already exist 
        const existingUser = await users.findOne({email,password})
        console.log(existingUser);

        if(existingUser){

            debugger

            //generate token using jwt-
            const token = jwt.sign({userId:existingUser._id},process.env.jwt_secret)
            res.status(200).json({existingUser,token})

            console.log("JWT Secret:", process.env.jwt_secret)
           
        }
        else{
            res.status(406).json("invalid email/password")   
            }
    }
    catch(err){
        res.status(401).json(err)
        }
    //console.log(username,email,password);
    

}