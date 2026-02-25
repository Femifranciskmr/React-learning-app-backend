const projects = require('../Models/projectModel')


//addproject
console.log('inside projectcontrol file');
exports.addProjects= async(req,res)=>{
    console.log(" inside add project api");
    const {title,language,overview,website} = req.body
    const projectImage= req.file.filename
    const userId= req.payload
    //console.log(title,language,overview,website,projectImage,userId);

    try{
        const existingPoject = await projects.findOne({website})
        if(existingPoject){
            res.status(406).json("cources already added")
        }else{
            const newProject = new projects({
                title,language,overview,website,projectImage,userId
            })
            await newProject.save()
            res.status(200).json(newProject)

        }
       
    }
    catch(err){
            res.status(401).json("add project request received")
    }
   
}

//get hompage projects

exports.getHomeProjects = async(req,res)=>{
    try{

        const allProjects=await projects.find().limit(3)
        res.status(200).json(allProjects)
    }catch(err){
        res.status(401).json(err)
    }
}

//get all projects
exports.getAllProjects = async(req,res)=>{
    try{
        const allProjects=await projects.find()
        res.status(200).json(allProjects)
    }catch(err){
        res.status(401).json(err)
    }
}


//get user projects
exports.getUserProjects = async(req,res)=>{
    const userId=req.payload
    try{
        const userallProjects=await projects.find({userId})
        res.status(200).json(userallProjects)
    }catch(err){
        res.status(401).json(err)
    }
}


//edit corses
exports.editProject=async (req,res)=>{
    const {title,language,overview,website,projectImage} = req.body
    const uploadImage = req.file?req.file.filename:projectImage
    const userId = req.payload
    const {pid} = req.params
    try{
        const updateProject = await projects.findByIdAndUpdate({_id:pid},{
            title,language,overview,website,projectImage:uploadImage,userId
        },{new:true})
        await updateProject.save()
        res.status(200).json(updateProject)
    }catch(err){
        res.status(401).json(err)
    }
}


//detete
exports.removeProject = async (req,res)=>{
    const {pid} = req.params
    try {
        const deleteData = await projects.findByIdAndDelete({_id:pid})
        res.status(200).json(deleteData)
    } catch (err) {
       res.status(401).json(err) 
    }
}


