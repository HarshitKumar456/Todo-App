const {DataTypes} = require('sequelize');
const sequelize = require('../config/db');

const Task = sequelize.define("task",{
    id :  {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey : true
    },
    title : {
        type : DataTypes.STRING,
        allowNull : false
    },
    description : {
        type : DataTypes.STRING,
        allowNull : true
    },
    userId : {
        type : DataTypes.INTEGER,
        allowNull : false,
        field : "user_id"
    }
});

module.exports = Task;