const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const User = sequelize.define(
  "User",
  {
    name: {
      type: DataTypes.STRING(60),
      allowNull: false
    },

    email: {
      type: DataTypes.STRING,
      unique: true
    },

    password: {
      type: DataTypes.STRING
    },

    address: {
      type: DataTypes.STRING(400)
    },

    role: {
      type: DataTypes.ENUM(
        "ADMIN",
        "USER",
        "OWNER"
      ),
      defaultValue: "USER"
    }
  },
  {
    tableName: "users",
    timestamps: false
  }
);

module.exports = User;