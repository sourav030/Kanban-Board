const express=require('express');
const cors=require('cors')
const connectDB=require('./src/config/db')
require('dotenv').config()
const taskRouter=require('./src/route/todoRoute')

const app=express();
const port=process.env.PORT||4000


connectDB();
app.use(express.json());
app.use(cors());
app.use('/api/v1',taskRouter)

app.get('/test', (req, res) => {
    res.send("Server working ✅");
});
app.listen(port,()=>{
    console.log(`app is listen of port number ${port}`);
})