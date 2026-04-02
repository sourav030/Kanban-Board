const express=require('express');
const {getTask,updateTask}=require('../controller/todoController')

const taskRouter=express.Router();

taskRouter.get('/task',getTask);
taskRouter.patch('/task/:id',updateTask);

module.exports=taskRouter;