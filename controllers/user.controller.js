const userService = require("../services/user.service");
const taskService = require("../services/task.service");

const loginPage = async (req, res) => {
    res.render("login");
}

const registerUser = async (req, res) => {
    res.render("registerUser");
}

const register = async (req, res) => {
    try {
        const result = await userService.registeruser(req.body);
        res.render("login");

    } catch (err) {
        res.render("registerUser", { error: err.message });
    }
}

const loginUser = async (req, res) => {
    try {
        const user = await userService.verifyUser(req.body);
        req.session.user = user;

        res.redirect("/home");

    } catch (err) {
        res.render("login", { error: err.message });
    }
}

const addTask = async (req, res) => {
    const userId = req.session.user.id;
    const { title, description } = req.body;

    await taskService.addTask({
        title,
        description,
        userId
    })
    res.redirect("/home");
}

const tasksForHome = async (req, res) => {
    try {
        let tasks = [];

        if (req.session.user) {
            tasks = await taskService.getAllTasks();
        }

        res.render("home", { tasks });

    } catch (err) {
        res.send("Error loading tasks");
    }
};

const loadEditpage = async (req, res) => {
    try {
        const id = req.params.id;
        const task = await taskService.getTaskById(id);
        if (!task) {
            return res.redirect("/home");
        }
        res.render("editTask", { task });
    } catch (err) {
        res.redirect("/home");
    }
};

const updateTask = async (req, res) => {

    const id = req.params.id;
    const { title, description } = req.body;
    if (!title || !description) {
        return res.send("Title and Description required");
    }
    await taskService.updateTask(id, title , description);
    res.redirect("/home");
};

const deleteTask = async(req , res) => {
    const id = req.params.id;
    await taskService.deleteTask(id);
    res.redirect("/home");
}

module.exports = { loginPage, registerUser, register, loginUser, addTask, tasksForHome, loadEditpage, updateTask, deleteTask };