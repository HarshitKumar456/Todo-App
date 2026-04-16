const taskRepo = require("../repositories/task.repo");

const addTask = async (data) => {
    const {title , description , userId} = data;
    if(!title || !description){
        throw new Error("All field are required");
    }
    const task = await taskRepo.createTask({
        title,
        description,
        userId
    });
    return {
        id : task.id,
        title : task.title,
        description : task.description
    }
}

const getAllTasks = async () => {
    return taskRepo.getAllTasks();
}

const getTaskById = async (id) => {
    return await taskRepo.taskById(id);
};

const updateTask = async (id, title, description) => {
    return await taskRepo.updateTask(id,{title,description});
};

const deleteTask = async (id) => {
    return await taskRepo.deleteTask(id);
}

module.exports = {addTask, getAllTasks, getTaskById, updateTask, deleteTask};