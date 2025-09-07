const app = require("./src/app");
const config = require("./src/config/config");
const sequelize = require("./src/config/db");


require("./src/models/User");
require("./src/models/Store");
require("./src/models/Rating");
require("./src/models/PasswordReset");

const startServer = async () => {
  try {
    await sequelize.authenticate();
    console.log("Database connected");

    await sequelize.sync({ alter: true }); 

    app.listen(config.PORT, () => {
      console.log(`Server running on port ${config.PORT}`);
    });
  } catch (err) {
    console.error("Unable to connect to DB:", err);
  }
};

startServer();
