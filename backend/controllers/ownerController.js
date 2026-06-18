const Store = require("../models/Store");
const Rating = require("../models/Rating");
const User = require("../models/User");

exports.dashboard = async (req, res) => {

  try {

    const stores = await Store.findAll({
      where: {
        owner_id: req.user.id
      }
    });

    const storeIds = stores.map(
      store => store.id
    );

    const ratings = await Rating.findAll();

    const ownerRatings =
      ratings.filter(r =>
        storeIds.includes(
          r.store_id
        )
      );

    let total = 0;

    const users = [];

    for (const rating of ownerRatings) {

      total += rating.rating;

      const user =
        await User.findByPk(
          rating.user_id
        );

      if (user) {

        users.push({
          userId: user.id,
          name: user.name,
          email: user.email,
          rating: rating.rating
        });

      }

    }

    const averageRating =
      ownerRatings.length
      ? total / ownerRatings.length
      : 0;

    res.status(200).json({
      success: true,
      totalStores: stores.length,
      totalRatings: ownerRatings.length,
      averageRating,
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