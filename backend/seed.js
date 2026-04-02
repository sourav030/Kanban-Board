const mongoose = require('mongoose');
require('dotenv').config();

const Task = require('./src/model/todoModel'); 


const tasks = [
  { name: "Task 1", description: "Complete assignment", status: "Todo" },
  { name: "Task 2", description: "Read documentation", status: "Progress" },
  { name: "Task 3", description: "Fix bugs", status: "Done" },
  { name: "Task 4", description: "Write tests", status: "Todo" },
  { name: "Task 5", description: "Design UI", status: "Progress" },
  { name: "Task 6", description: "Setup backend", status: "Done" },
  { name: "Task 7", description: "API integration", status: "Todo" },
  { name: "Task 8", description: "Deploy app", status: "Progress" }
  
];


const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected");

    
    await Task.deleteMany();

    
    await Task.insertMany(tasks);

    console.log("15 tasks inserted successfully");

    mongoose.connection.close();
  } catch (error) {
    console.error("Error seeding data:", error);
    mongoose.connection.close();
  }
};

seedData();