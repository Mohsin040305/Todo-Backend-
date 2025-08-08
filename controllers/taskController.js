const Task = require("../models/taskModel");
const asyncHandler = require("express-async-handler");

const getTasks = asyncHandler(async (req, res) => {
    const tasks = await Task.find({user_id: req.user.id});
    res.status(200).json(tasks);
})

const createTask = asyncHandler(async (req, res) => {
    const {title, description, status, dueDate} = req.body;
    if (!title) {
        res.status(400);
        throw new Error("Title is required");
    }
    const task = await Task.create({
        user_id: req.user.id,
        title,
        description,
        status,
        dueDate,
    });
    res.status(201).json(task);
})

const updateTask = asyncHandler(async (req, res) => {
    const task = await Task.findById(req.params.id);

    if(!task) {
        res.status(404);
        throw new Error("Task not found");
    }
    if(task.user_id.toString() !== req.user.id){
        res.status(403);
        throw new Error("You cant update this task");
    }

    const updatedTask = await Task.findByIdAndUpdate(req.params.id, req.body,{
        new: true,
    });
    res.status(200).json(updatedTask)
});

const deleteTask = asyncHandler(async (req, res) => {
    const task = await Task.findById(req.params.id);

    if(!task) {
        res.status(404);
        throw new Error("Task not found");
    }
    if(task.user_id.toString() !== req.user.id){
        res.status(403);
        throw new Error("You cant delete this task");
    }

    await task.deleteOne();
    res.status(200).json({
        message: "Task deleted",
        id: req.params.id
    });
});

module.exports = {
    getTasks,
    createTask,
    updateTask,
    deleteTask
};