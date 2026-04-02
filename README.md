📋 Interactive Kanban Board
A full-stack Task Management application featuring a dynamic drag-and-drop interface. This project allows users to manage tasks across different stages with real-time UI synchronization and persistent database updates.

🚀 Features
Drag-and-Drop Workflow: Move tasks seamlessly between "To Do", "In Progress", and "Done" columns using vuedraggable.

Real-time Synchronization: Column headers automatically update task counts as items are moved.

State Persistence: Every move triggers a backend update to ensure the task status is saved in MongoDB.

Responsive UI: Clean 3-column layout built with Vue.js and Tailwind CSS.

Gemini said
Here is a clean, professional README.md file tailored for your project. It highlights the tech stack, features, and setup instructions.

📋 Interactive Kanban Board
A full-stack Task Management application featuring a dynamic drag-and-drop interface. This project allows users to manage tasks across different stages with real-time UI synchronization and persistent database updates.

🚀 Features
Drag-and-Drop Workflow: Move tasks seamlessly between "To Do", "In Progress", and "Done" columns using vuedraggable.

Real-time Synchronization: Column headers automatically update task counts as items are moved.

State Persistence: Every move triggers a backend update to ensure the task status is saved in MongoDB.

Responsive UI: Clean 3-column layout built with Vue.js and Tailwind CSS.

🛠️ Tech Stack
Frontend:

Vue.js 3 (Composition API)

Tailwind CSS (Styling)

Vuedraggable (Drag-and-drop logic)

Axios (API Requests)

Backend:

Node.js & Express

MongoDB & Mongoose (Database)

Cors (Cross-origin resource sharing)

git clone https://github.com/sourav030/Kanban-Board
cd kanban-board

Backend Setup
Navigate to the server folder: cd server

Install dependencies: npm install

Create a .env file and add your MONGO_URI.

Start the server: npm run dev


Frontend Setup
Navigate to the client folder: cd client

Install dependencies: npm install

Start the development server: npm run dev