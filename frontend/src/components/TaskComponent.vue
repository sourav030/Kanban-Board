<script setup>
defineProps({
    task:Object
})
</script>



<template>
  <div class="  bg-white rounded-2xl shadow-md p-4 border border-gray-100 hover:shadow-lg transition-all duration-300">

 
    <h3 class="text-lg font-semibold text-gray-800">
      {{ task.name }}
    </h3>

  
    <p class="text-sm text-gray-500 mt-1">
      {{ task.description }}
    </p>

  
    <div class="flex items-center justify-between mt-4">
      <span class="px-3 py-1 text-xs font-medium rounded-full bg-blue-100 text-blue-600">
        {{ task.status }}
      </span>
      
    </div>

  </div>
</template>