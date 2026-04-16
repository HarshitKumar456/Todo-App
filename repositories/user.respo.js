const user = require("../models/user.model");

const createUser = async (userData) => {
    return await user.create(userData);
};

const findByEmail = async (email) => {
    return await user.findOne({ where : {email}});
};

module.exports = {createUser, findByEmail};