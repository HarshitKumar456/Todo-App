const app = require('./app');
const sequelize = require("./config/db");
require("./models/task.model");
require("./models/user.model");
require("./models/index")

const PORT = process.env.PORT || 5000;

async function startServer() {
  try {
    await sequelize.sync({});
    console.log("Database Ready!");
    app.listen(PORT, () => console.log(`Server running on ${PORT}`));
  } catch (error) {
    console.error("Critical Startup Error:", error);
  }
}

startServer();