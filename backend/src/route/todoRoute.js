const express=require('express');
const {getTask,updateTask,createTask}=require('../controller/todoController')

const taskRouter=express.Router();

taskRouter.post('/createtask',createTask);
taskRouter.get('/task',getTask);
taskRouter.patch('/task/:id',updateTask);

module.exports=taskRouter;