const User = require("../models/User");
const Store = require("../models/Store");
const Rating = require("../models/Rating");

const { Op } = require("sequelize");
// Dashboard
// exports.dashboard = async (req, res) => {
//   res.status(200).json({
//     success: true,
//     message: "Admin Dashboard Working",
//     user: req.user,
//   });
// };


exports.dashboard = async (req, res) => {

  try {

    const totalUsers =
      await User.count();

    const totalStores =
      await Store.count();

    const totalRatings =
      await Rating.count();

    res.status(200).json({
      success: true,
      totalUsers,
      totalStores,
      totalRatings
    });

  } catch (err) {

    console.log(err);

    res.status(500).json({
      success: false,
      message: "Server Error"
    });

  }

};


// Add User
exports.addUser = async (req, res) => {
  try {

    // const user = await User.create(req.body);


    const existingUser = await User.findOne({
  where: {
    email: req.body.email
  }
});

if (existingUser) {
  return res.status(400).json({
    success: false,
    message: "User already exists"
  });
}

// const user = await User.create(req.body);


const bcrypt = require("bcryptjs");

const hashedPassword =
  await bcrypt.hash(req.body.password, 10);

const user = await User.create({
  ...req.body,
  password: hashedPassword
});



    res.status(201).json({
      success: true,
      message: "User Added Successfully",
      user,
    });

  } catch (err) {

    console.log(err);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });

  }
};

// Add Store
exports.addStore = async (req, res) => {
  try {

    // const store = await Store.create(req.body);


    const existingStore = await Store.findOne({
  where: {
    email: req.body.email
  }
});

if (existingStore) {
  return res.status(400).json({
    success: false,
    message: "Store already exists"
  });
}

const store = await Store.create(req.body);


    

    res.status(201).json({
      success: true,
      message: "Store Added Successfully",
      store,
    });

  } catch (err) {

    console.log(err);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });

  }
};

// Get All Users
// exports.getUsers = async (req, res) => {
//   try {

//     const users = await User.findAll({
//       attributes: [
//         "id",
//         "name",
//         "email",
//         "address",
//         "role",
//       ],
//     });

//     res.status(200).json({
//       success: true,
//       count: users.length,
//       users,
//     });

//   } catch (err) {

//     console.log(err);

//     res.status(500).json({
//       success: false,
//       message: "Server Error",
//     });

//   }
// };

exports.getUsers = async (req, res) => {

  try {

    const {
      name,
      email,
      address,
      role,
      sort = "name",
      order = "ASC"
    } = req.query;

    const where = {};

    if (name) {
      where.name = {
        [Op.like]: `%${name}%`
      };
    }

    if (email) {
      where.email = {
        [Op.like]: `%${email}%`
      };
    }

    if (address) {
      where.address = {
        [Op.like]: `%${address}%`
      };
    }

    if (role) {
      where.role = role;
    }

    const users = await User.findAll({
      where,
      attributes: [
        "id",
        "name",
        "email",
        "address",
        "role"
      ],
      order: [[sort, order]]
    });

    res.status(200).json({
      success: true,
      count: users.length,
      users
    });

  } catch (err) {

    console.log(err);

    res.status(500).json({
      success: false,
      message: "Server Error"
    });

  }

};





// Get All Stores


exports.getStores = async (req, res) => {

  try {

    const stores = await Store.findAll();

    const result = [];

    for (const store of stores) {

      const ratings =
        await Rating.findAll({
          where: {
            store_id: store.id
          }
        });

      let total = 0;

      ratings.forEach(r => {
        total += r.rating;
      });

      const overallRating =
        ratings.length
        ? total / ratings.length
        : 0;

      result.push({
        id: store.id,
        name: store.name,
        email: store.email,
        address: store.address,
        owner_id: store.owner_id,
        overallRating
      });

    }

    res.status(200).json({
      success: true,
      count: result.length,
      stores: result
    });

  } catch (err) {

    console.log(err);

    res.status(500).json({
      success: false,
      message: "Server Error"
    });

  }

};


//UPDATE STORE 

exports.updateStore = async (req, res) => {

  try {

    const { id } = req.params;

    // await Store.update(
    //   req.body,
    //   {
    //     where: { id }
    //   }
    // );


    const store = await Store.findByPk(id);

if (!store) {
  return res.status(404).json({
    success: false,
    message: "Store Not Found"
  });
}

await store.update(req.body);
    res.status(200).json({
      success: true,
      message: "Store Updated Successfully"
    });

  } catch (err) {

    console.log(err);

    res.status(500).json({
      success: false,
      message: "Server Error"
    });

  }

};


//delete store


exports.deleteStore = async (req, res) => {

  try {

    const { id } = req.params;

    // await Store.destroy({
    //   where: { id }
    // });


    const store = await Store.findByPk(id);

if (!store) {
  return res.status(404).json({
    success: false,
    message: "Store Not Found"
  });
}

await store.destroy();
    res.status(200).json({
      success: true,
      message: "Store Deleted Successfully"
    });

  } catch (err) {

    console.log(err);

    res.status(500).json({
      success: false,
      message: "Server Error"
    });

  }

};


//user detail api

exports.getUserById = async (req, res) => {

  try {

    const { id } = req.params;

    const user = await User.findByPk(id, {
      attributes: [
        "id",
        "name",
        "email",
        "address",
        "role"
      ]
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User Not Found"
      });
    }

    res.status(200).json({
      success: true,
      user
    });

  } catch (err) {

    console.log(err);

    res.status(500).json({
      success: false,
      message: "Server Error"
    });

  }

};