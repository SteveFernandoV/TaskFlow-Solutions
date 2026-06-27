const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({

    title:{
        type:String,
        required:true
    },

    description:{
        type:String,
        required:true
    },

    priority:{
        type:String,
        enum:["Baja","Media","Alta"],
        default:"Media"
    },

    status:{
        type:String,
        enum:["Pendiente","En proceso","Completada"],
        default:"Pendiente"
    },

    assignedTo:{
        type:String,
        required:true
    }

},{
    timestamps:true
});

module.exports = mongoose.model("Task",taskSchema);