const Task = require('../models/Task');

const getAllTasks = async (req, res) => {
    try {
        const tasks = (await Task.find()).sort({ createdAt: -1 });
        res.status(200).json(tasks);
    } catch (err) {
        res.status(500).json({ error: 'Failed to fetch tasks', message: err.message });
    }
};

const createTask = async (req, res) => {
    const { title, description, status } = req.body;
    try {
        if (!title) {
            return res.status(400).json({ error: 'Title is required' });
        }
        const newTask = new Task({ title, description: description || '', status: status || 'A faire' });
        const savedTask = await newTask.save();
        res.status(201).json(savedTask);
    } catch (err) {
        if (err.name === 'ValidationError') {
            return res.status(400).json({ error: 'Validation error', message: err.message });
        }
        res.status(500).json({ error: 'Failed to create task', message: err.message });
    }
};

const updateTask = async (req, res) => {
    try {
    const { id } = req.params;
    const { title, description, status } = req.body;
    
    if (!title) {
        return res.status(400).json({ error: 'Title is required' });
    }
    const updatedTask = await Task.findByIdAndUpdate(id, { title, description, status }, { new: true, runValidators: true });
    id,
    {status},
    { new: true, runValidators: true }
    if (!updatedTask) {
        return res.status(404).json({ error: 'Task not found' });
    }
    res.status(200).json(updatedTask);
    } catch (err) {
        res.status(500).json({ error: 'Failed to update task', message: err.message });
    }
};

const deleteTask = async (req, res) => {
    try {
    const { id } = req.params;
    const deletedTask = await Task.findByIdAndDelete(id);
    if (!deletedTask) {
        return res.status(404).json({ error: 'Task not found' });
    }
    res.status(200).json({ message: 'Task deleted successfully' });
    }   catch (err) {
        res.status(500).json({ error: 'Failed to delete task', message: err.message });
    }
};
module.exports = {
    getAllTasks,
    createTask,
    updateTask,
    deleteTask
};
