const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Rating = sequelize.define(
  "Rating",
  {
    user_id: {
      type: DataTypes.INTEGER,
      allowNull: false
    },

    store_id: {
      type: DataTypes.INTEGER,
      allowNull: false
    },

    rating: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        min: 1,
        max: 5
      }
    }
  },
  {
    tableName: "ratings",
    timestamps: false
  }
);

module.exports = Rating;

