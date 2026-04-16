const bcrypt = require("bcrypt");
const userRepo = require("../repositories/user.respo");

const registeruser = async (data) => {
    const { name , email , password} = data;

    if (!name || !email || !password) {
    throw new Error("All fields are required");
}

    //check existing user
    const existingUser = await userRepo.findByEmail(email);
    if(existingUser){
        throw new Error("Email already Exists");
    }

    // hash password
    const hashpassword = await bcrypt.hash(password , 10);

    const newUser = await userRepo.createUser({
        name,
        email,
        password : hashpassword
    });

    return {
        id : newUser.id,
        name : newUser.name,
        email : newUser.email
    };
};

const verifyUser = async (data) => {
    const {email, password} = data;

    const user = await userRepo.findByEmail(email);
    if(!user){
        throw new Error("Invalid email or password");
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if(!isMatch){
        throw new Error("Invalid email or password");
    }
    return {
        id: user.id,
        name : user.name,
        email : user.email
    };
};

module.exports = {registeruser,verifyUser}