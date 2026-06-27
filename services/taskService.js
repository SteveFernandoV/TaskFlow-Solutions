const Task = require("../models/Task");

exports.getAll = async(filters)=>{

    return await Task.find(filters);

};

exports.getById = async(id)=>{

    return await Task.findById(id);

};

exports.create = async(data)=>{

    return await Task.create(data);

};

exports.update = async(id,data)=>{

    return await Task.findByIdAndUpdate(id,data,{new:true});

};

exports.remove = async(id)=>{

    return await Task.findByIdAndDelete(id);

};