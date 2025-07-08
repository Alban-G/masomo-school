// require mongoose for DB
const mongoose = require('mongoose');
// define schema
const Schema = mongoose.Schema;

const userSchema = new Schema ({
    name: {
        type:String,
        require:true

    },
    email: {
        type:String,
        require:true,
        unique:true
    },
    dob: {
        type:Date,
        default:Date.now
    },
    password: {
        type:String,
        require:true
    },
    photo:String
})
// Employee Schema
const employeeSchema = new Schema ({
    userId: {
        type:Schema.Types.ObjectId, ref:"User",
        default:null,
    },
    firstName: {
        type:String
    },
    lastName: {
        type:String
    },
    email: {
        type:String,
        required:true,
        unique:true
    },
    taskId: {
        type:Schema.Types.ObjectId, ref:'Task'
    },
    hireDate: {
        type:Date
    },
    salary: {
        type:Number
    },
    createdAt: {
        type:Date,
        default:Date.now
    },
    updatedAt: {
        type:Date,
        default:Date.now
    }
})
// Task Schema
const taskSchema = new Schema ({
    title: {
        type:String,
        required:true
    },
    description: {
        type:String
    },
    assignedTo: {
        type:Schema.Types.ObjectId, ref:'Employee'
    },
    status: {
        type:String,
        default:'pending'
    },
    dueDate: {
        type:Date,
        required:true
    },
    createdAt: {
        type:Date,
        default:Date.now
    },
    updatedAt: {
        type:Date,
        default:Date.now
    }
})

const User = mongoose.model("User", userSchema);
const Employee = mongoose.model("Employee", employeeSchema);
const Task = mongoose.model("Task", taskSchema);

// exporting Schema
module.exports = {User, Employee, Task};