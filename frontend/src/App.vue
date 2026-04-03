<script setup>
import axios from 'axios';
import { ref, onMounted } from 'vue';
import draggable from 'vuedraggable';
import TaskComponent from './components/TaskComponent.vue';
import AddTask from './components/AddTask.vue';


const todo = ref([]);
const progress = ref([]);
const done = ref([]);


const fetchData = async () => {
  try {
    const res = await axios.get('http://localhost:3000/api/v1/task');
    const allTasks = res.data.result;

    todo.value = allTasks.filter(t => t.status === 'Todo');
    progress.value = allTasks.filter(t => t.status === 'Progress');
    done.value = allTasks.filter(t => t.status === 'Done');

  } catch (err) {
    console.error(err.message);
  }
};


const updateStatus = async (task, newStatus) => {
  try {
   const res= await axios.patch(`http://localhost:3000/api/v1/task/${task._id}`, {
      status: newStatus
    });
    
  } catch (err) {
    console.error(err.message);
  }
};


const handleChange = (evt, newStatus) => {
  if (evt.added) {
  console.log(evt)
    const task = evt.added.element;

    
    task.status = newStatus;

    
    updateStatus(task, newStatus);
  }
};

onMounted(fetchData);
</script>

<template>
  <AddTask @task-add="fetchData"/>
  <div class="grid grid-cols-1 md:grid-cols-3 gap-6 p-8">

    <!-- TODO -->
    <div class="bg-gray-100 p-4 rounded-xl h-full">
      <h2 class="font-bold mb-4">TO DO ({{ todo.length }})</h2>

      <draggable
        v-model="todo"
        group="tasks"
        item-key="_id"
        class="min-h-[400px] flex flex-col gap-3"
        @change="(evt) => handleChange(evt, 'Todo')"
      >
        <template #item="{ element }">
          <TaskComponent :task="element" />
        </template>
      </draggable>
    </div>

    <!-- IN PROGRESS -->
    <div class="bg-gray-100 p-4 rounded-xl">
      <h2 class="font-bold mb-4">
        IN PROGRESS ({{ progress.length }})
      </h2>

      <draggable
        v-model="progress"
        group="tasks"
        item-key="_id"
        class="min-h-[400px] flex flex-col gap-3"
        @change="(evt) => handleChange(evt, 'Progress')"
      >
        <template #item="{ element }">
          <TaskComponent :task="element" />
        </template>
      </draggable>
    </div>

    <!-- DONE -->
    <div class="bg-gray-100 p-4 rounded-xl">
      <h2 class="font-bold mb-4">DONE ({{ done.length }})</h2>

      <draggable
        v-model="done"
        group="tasks"
        item-key="_id"
        class="min-h-[400px] flex flex-col gap-3"
        @change="(evt) => handleChange(evt, 'Done')"
      >
        <template #item="{ element }">
          <TaskComponent :task="element" />
        </template>
      </draggable>
    </div>

  </div>
</template>