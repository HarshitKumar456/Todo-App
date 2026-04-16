const task = require("../models/task.model");

const createTask = async (data) => {
    return await task.create(data);
}

const getAllTasks = async () => {
    return await task.findAll();
}

const taskById = async (id) => {
    return await task.findByPk(id);
}

const updateTask = async (id, data) => {
    return await task.update(data,{where : {id}});
};

const deleteTask = async (id) => {
    return await task.destroy({where : {id}});
};

module.exports = { createTask, getAllTasks, taskById, updateTask, deleteTask};