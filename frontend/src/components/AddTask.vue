<script setup>
import axios from 'axios';
import { reactive } from 'vue';

const emit=defineEmits(['task-add'])
const data=reactive({
    task:"",
    description:"",
    status:"Todo"
})

const onsubmit=async()=>{
    try{
        if(!data.task || !data.description){
            alert('All Field are required');
            return;
        }
      const result=await axios.post("http://localhost:3000/api/v1/createTask",{name:data.task,description:data.description})
      emit('task-add')
      console.log(result);
    }catch(error){
        console.log(error.message);
    }
}
</script>

<template>
    <div class="flex justify-center">
       
        <div class="flex flex-col gap-2 w-[450px] pt-2">
            <input v-model="data.task" class="border p-2 " type="text" placeholder="Enter Task name">
            <input v-model="data.description" class="border p-2 " type="text" placeholder="Enter Description">
            <button @click="onsubmit" class="border p-2 rounded-xl ">Submit</button>
        </div>
    </div>
</template>