<script setup>
import axios from 'axios';
import { ref, onMounted, onUnmounted } from 'vue';
import draggable from 'vuedraggable';
import TaskComponent from './components/TaskComponent.vue';
import AddTask from './components/AddTask.vue';

const todo = ref([]);
const progress = ref([]);
const done = ref([]);
const statusHistory = ref([]);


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

const getListByStatus = (status) => {
  if (status === 'Todo') return todo.value;
  if (status === 'Progress') return progress.value;
  if (status === 'Done') return done.value;
  return [];
};

const undoLastStatusChange = async () => {
  if (!statusHistory.value.length) return;

  const lastChange = statusHistory.value.pop();
  const fromList = getListByStatus(lastChange.from);
  const toList = getListByStatus(lastChange.to);

  const taskIndex = toList.findIndex((item) => item._id === lastChange.taskId);
  if (taskIndex === -1) return;

  const [task] = toList.splice(taskIndex, 1);
  task.status = lastChange.from;
  fromList.push(task);
  await updateStatus(task, lastChange.from);
};

const handleKeyDown = (event) => {
  if (!(event.ctrlKey && event.key.toLowerCase() === 'z')) return;

  const activeTag = document.activeElement?.tagName;
  const isTyping =
    activeTag === 'INPUT' ||
    activeTag === 'TEXTAREA' ||
    document.activeElement?.isContentEditable;

  if (isTyping) return;

  event.preventDefault();
  undoLastStatusChange();
};


const handleChange = (evt, newStatus) => {
  
  if (evt.added) {
  
    const task = evt.added.element;
    const oldStatus = task.status;
    if (oldStatus !== newStatus) {
      statusHistory.value.push({
        taskId: task._id,
        from: oldStatus,
        to: newStatus
      });
    }
    task.status = newStatus;
    updateStatus(task, newStatus);
  }
};

onMounted(() => {
  fetchData();
  window.addEventListener('keydown', handleKeyDown);
});

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeyDown);
});
</script>

<template>
  <AddTask @task-add="fetchData"/>
  <div class="grid grid-cols-1 md:grid-cols-3 gap-6 p-8">

    <!-- TODO -->
    <div class="bg-gray-100 p-4 rounded-xl h-full bg-red-400">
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
    <div class="bg-gray-100 p-4 rounded-xl bg-yellow-400">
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
    <div class="bg-gray-100 p-4 rounded-xl bg-green-400">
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