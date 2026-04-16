const express = require("express")
const router = express.Router();
const userController = require("../controllers/user.controller");


router.get("/login", userController.loginPage);
router.get("/register", userController.registerUser);
router.post("/registration-Form", userController.register);
router.post("/loginUser", userController.loginUser);
router.post("/add-task", userController.addTask);
router.get("/home",userController.tasksForHome);
router.get("/edit/:id", userController.loadEditpage);
router.post("/update-task/:id", userController.updateTask);
router.post("/delete/:id", userController.deleteTask);

module.exports = router;
