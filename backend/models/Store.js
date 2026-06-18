// const { DataTypes } = require("sequelize");
// const sequelize = require("../config/db");

// const Store = sequelize.define("Store", {
//   name: DataTypes.STRING,

//   email: DataTypes.STRING,

//   address: DataTypes.STRING
// });

// module.exports = Store;



const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Store = sequelize.define(
  "Store",
  {
    name: {
      type: DataTypes.STRING,
      allowNull: false
    },

    email: {
      type: DataTypes.STRING,
      allowNull: false
    },

    address: {
      type: DataTypes.STRING,
      allowNull: false
    },

    owner_id: {
      type: DataTypes.INTEGER
    }
  },
  {
    tableName: "stores",
    timestamps: false
  }
);

module.exports = Store;