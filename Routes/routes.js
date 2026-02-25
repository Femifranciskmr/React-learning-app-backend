const express = require('express')
const router=express.Router()
const userController=require('../Controllers/userController')
const projectController=require('../Controllers/projectController')
const jwtMiddleware = require('../Middlewares/jwtMiddleware')
const multerConfig = require('../Middlewares/multerMiddleware')

//route for register
router.post('/register',userController.register)
//route for login
router.post('/login',userController.login)

//route for add
router.post('/add-project',jwtMiddleware,multerConfig.single('projectImage'),projectController.addProjects)

//gethomeproject
router.get('/home-projects',projectController.getHomeProjects)
//geth all project
router.get('/all-projects',jwtMiddleware,projectController.getAllProjects)
//get usr project
router.get('/user-projects',jwtMiddleware,projectController.getUserProjects)
//edit usr project
router.put('/project/edit/:pid',jwtMiddleware,multerConfig.single("projectImage"),projectController.editProject)
//remove project
router.delete('/project/remove/:pid',jwtMiddleware,projectController.removeProject)

module.exports=router