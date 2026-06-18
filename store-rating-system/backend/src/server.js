const app = require("./app");
const sequelize = require("./config/db");

require("./models/User");
require("./models/Store");
require("./models/Rating");

require("./models");

const PORT = process.env.PORT || 5000;

sequelize
  .sync({ alter: true })
  .then(() => {
    console.log("Database Connected Successfully");

    app.listen(PORT, () => {
      console.log(`Server Running On Port ${PORT}`);
    });
  })
  .catch(console.error);
