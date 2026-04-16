const sequelize = require("../config/db")
const User = require("../models/user.model")
const Task = require("../models/task.model");


User.hasMany(Task,{foreignKey : 'user_id', onDelete : 'CASCADE'});
Task.belongsTo(User,{foreignKey:'user_id'});


module.exports = {User , Task};