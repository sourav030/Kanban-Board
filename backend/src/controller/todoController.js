const Task=require('../model/todoModel');

const createTask=async(req,res)=>{
    try{
        const {name,description,status}=req.body;
        if(!name || !description){
            return res.status(403).json({message:"All Field are required"});
        }
        const task=new Task({name,description,status});
        await task.save();
        return res.status(200).json({message:"Task Create SuccessFull"});
    }catch(error){
        console.log(error.message);
        res.status(500).json({message:"Server Side Error"});
    }
}

const getTask=async(req,res)=>{
    try{
        console.log('request a rha hai')
       const result=await Task.find({});
       return res.status(200).json({result});
    }catch(error){
        return res.status(500).json({message:"Server Side Error"})
    }
}

const updateTask=async(req,res)=>{
    try{
        const {id}=req.params;
        const {status}=req.body;
      
        if(!id || !status){
            return res.status(403).json({message:"All Field Are required"})
        }
      
        const result=await Task.findByIdAndUpdate(id,{status},{new:true})

        if(!result){
            res.status(400).json({message:"Task not found"})
        }

        return res.status(200).json({
            message: "Task updated successfully",
            task: result
        });

    }catch(error){

        return res.status(500).json({message:"Server Side Error"})

    }
}

module.exports={getTask,updateTask, createTask};