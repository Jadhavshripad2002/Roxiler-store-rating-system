require("dotenv").config();

const express = require("express");
const cors = require("cors");

const sequelize =
  require("./config/db");

const authRoutes =
  require("./routes/authRoutes");

const adminRoutes =
  require("./routes/adminRoutes");

const userRoutes =
  require("./routes/userRoutes");

const ownerRoutes =
  require("./routes/ownerRoutes");

const app = express();

app.use(cors());

app.use(express.json());

/* Auth Routes */

app.use(
  "/api/auth",
  authRoutes
);

/* Admin Routes */

app.use(
  "/api/admin",
  adminRoutes
);

/* User Routes */

app.use(
  "/api/user",
  userRoutes
);

/* Owner Routes */

app.use(
  "/api/owner",
  ownerRoutes
);

sequelize
  .sync()
  .then(() => {

    console.log(
      "Database Connected"
    );

    app.listen(
      process.env.PORT,
      () => {

        console.log(
          `Server Running On ${process.env.PORT}`
        );

      }
    );

  })
  .catch((err) => {

    console.log(err);

  });