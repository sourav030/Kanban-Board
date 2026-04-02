const mongoose = require('mongoose');

const TaskSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    status: {
        type: String,
        enum: ['Todo', 'Progress', 'Done'],
        default: 'Todo' 
    }
});

module.exports = mongoose.model('Task', TaskSchema);