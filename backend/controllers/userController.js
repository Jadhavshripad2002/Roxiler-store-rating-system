// const Store =
// require("../models/Store");

// const Rating =
// require("../models/Rating");

// const User =
// require("../models/User");

// const bcrypt =
// require("bcryptjs");

// exports.getStores =
// async (req, res) => {

//   try {

//     const stores =
//       await Store.findAll();

//     res.json(stores);

//   } catch (err) {

//     res.status(500).json(err);

//   }

// };

// exports.submitRating =
// async (req, res) => {

//   try {

//     const {
//       storeId,
//       rating
//     } = req.body;

//     const existing =
//       await Rating.findOne({
//         where: {
//           user_id: req.user.id,
//           store_id: storeId
//         }
//       });

//     if (existing) {

//       existing.rating =
//         rating;

//       await existing.save();

//       return res.json({
//         message:
//         "Rating Updated"
//       });

//     }

//     await Rating.create({
//       user_id: req.user.id,
//       store_id: storeId,
//       rating
//     });

//     res.json({
//       message:
//       "Rating Submitted"
//     });

//   } catch (err) {

//     res.status(500).json(err);

//   }

// };

// exports.changePassword =
// async (req, res) => {

//   try {

//     const {
//       oldPassword,
//       newPassword
//     } = req.body;

//     const user =
//       await User.findByPk(
//         req.user.id
//       );

//     const match =
//       await bcrypt.compare(
//         oldPassword,
//         user.password
//       );

//     if (!match) {

//       return res.status(400)
//       .json({
//         message:
//         "Wrong Password"
//       });

//     }

//     user.password =
//       await bcrypt.hash(
//         newPassword,
//         10
//       );

//     await user.save();

//     res.json({
//       message:
//       "Password Updated"
//     });

//   } catch (err) {

//     res.status(500).json(err);

//   }

// };






const Store = require("../models/Store");
const Rating = require("../models/Rating");
const User = require("../models/User");

const bcrypt = require("bcryptjs");


// Get All Stores
// exports.getStores = async (req, res) => {

//   try {

//     const stores = await Store.findAll();

//     res.status(200).json({
//       success: true,
//       count: stores.length,
//       stores
//     });

//   } catch (err) {

//     console.log(err);

//     res.status(500).json({
//       success: false,
//       message: "Server Error"
//     });

//   }

// };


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

      const userRating =
        await Rating.findOne({
          where: {
            store_id: store.id,
            user_id: req.user.id
          }
        });

      result.push({
        id: store.id,
        name: store.name,
        email: store.email,
        address: store.address,
        overallRating,
        userRating:
          userRating
          ? userRating.rating
          : null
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










// Submit Rating
exports.submitRating = async (req, res) => {

  try {

    const { storeId, rating } = req.body;

    if (rating < 1 || rating > 5) {
      return res.status(400).json({
        success: false,
        message: "Rating must be between 1 and 5"
      });
    }

    const store = await Store.findByPk(storeId);

    if (!store) {
      return res.status(404).json({
        success: false,
        message: "Store Not Found"
      });
    }

    const existing = await Rating.findOne({
      where: {
        user_id: req.user.id,
        store_id: storeId
      }
    });

    if (existing) {

      existing.rating = rating;

      await existing.save();

      return res.status(200).json({
        success: true,
        message: "Rating Updated"
      });

    }

    await Rating.create({
      user_id: req.user.id,
      store_id: storeId,
      rating
    });

    res.status(201).json({
      success: true,
      message: "Rating Submitted"
    });

  } catch (err) {

    console.log(err);

    res.status(500).json({
      success: false,
      message: "Server Error"
    });

  }

};

// Update Rating
exports.updateRating = async (req, res) => {

  try {

    const { id } = req.params;
    const { rating } = req.body;

    if (rating < 1 || rating > 5) {
      return res.status(400).json({
        success: false,
        message: "Rating must be between 1 and 5"
      });
    }

    const existingRating =
      await Rating.findByPk(id);

    if (!existingRating) {
      return res.status(404).json({
        success: false,
        message: "Rating Not Found"
      });
    }

    existingRating.rating = rating;

    await existingRating.save();

    res.status(200).json({
      success: true,
      message: "Rating Updated Successfully"
    });

  } catch (err) {

    console.log(err);

    res.status(500).json({
      success: false,
      message: "Server Error"
    });

  }

};

// Change Password
exports.changePassword = async (req, res) => {

  try {

    const {
      oldPassword,
      newPassword
    } = req.body;

    const user = await User.findByPk(
      req.user.id
    );

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User Not Found"
      });
    }

    const match =
      await bcrypt.compare(
        oldPassword,
        user.password
      );

    if (!match) {

      return res.status(400).json({
        success: false,
        message: "Wrong Password"
      });

    }

    user.password =
      await bcrypt.hash(
        newPassword,
        10
      );

    await user.save();

    res.status(200).json({
      success: true,
      message: "Password Updated Successfully"
    });

  } catch (err) {

    console.log(err);

    res.status(500).json({
      success: false,
      message: "Server Error"
    });

  }

};