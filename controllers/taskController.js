const service = require("../services/taskService");

exports.getAll = async(req,res)=>{

    const filters={};

    if(req.query.assignedTo)
        filters.assignedTo=req.query.assignedTo;

    if(req.query.status)
        filters.status=req.query.status;

    if(req.query.priority)
        filters.priority=req.query.priority;

    const tasks=await service.getAll(filters);

    res.json(tasks);

};

exports.getById = async(req,res)=>{

    const task=await service.getById(req.params.id);

    res.json(task);

};

exports.create = async(req,res)=>{

    const task=await service.create(req.body);

    res.status(201).json(task);

};

exports.update = async(req,res)=>{

    const task=await service.update(req.params.id,req.body);

    res.json(task);

};

exports.remove = async(req,res)=>{

    await service.remove(req.params.id);

    res.json({
        mensaje:"Tarea eliminada correctamente"
    });

};