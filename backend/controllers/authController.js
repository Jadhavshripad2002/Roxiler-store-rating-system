const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// Register


// exports.register = async (req, res) => {
//   try {

//     const {
//       name,
//       email,
//       password,
//       address,
//       role
//     } = req.body;

//     // Check user already exists
//     const existingUser = await User.findOne({
//       where: { email }
//     });

//     if (existingUser) {
//       return res.status(400).json({
//         success: false,
//         message: "User already exists"
//       });
//     }

//     const hashedPassword =
//       await bcrypt.hash(password, 10);

//     const user = await User.create({
//       name,
//       email,
//       password: hashedPassword,
//       address,
//       role: role || "USER"
//     });

//     console.log("REGISTER USER =", user.toJSON());

//     res.status(201).json({
//       success: true,
//       message: "User Registered Successfully",
//       user
//     });

//   } catch (err) {

//     console.log(err);

//     res.status(500).json({
//       success: false,
//       message: "Server Error"
//     });

//   }
// };



exports.register = async (req, res) => {

  try {

    const {
      name,
      email,
      password,
      address,
      role
    } = req.body;



    // Name Validation
    if (
      !name ||
      name.length < 20 ||
      name.length > 60
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Name must be between 20 and 60 characters"
      });
    }

    // Email Validation
    const emailRegex =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
     
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: "Invalid Email"
      });
    }

    // Address Validation
    if (
      address &&
      address.length > 400
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Address must be less than 400 characters"
      });
    }

    // Password Validation
    const passwordRegex =
      /^(?=.*[A-Z])(?=.*[!@#$%^&*]).{8,16}$/;

    if (
      !passwordRegex.test(password)
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Password must be 8-16 chars, contain 1 uppercase and 1 special character"
      });
    }

    // Check Existing User
    const existingUser =
      await User.findOne({
        where: { email }
      });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message:
          "User already exists"
      });
    }

    const hashedPassword =
      await bcrypt.hash(
        password,
        10
      );

    const user =
      await User.create({
        name,
        email,
        password:
          hashedPassword,
        address,
        role:
          role || "USER"
      });

    console.log(
      "REGISTER USER =",
      user.toJSON()
    );

    res.status(201).json({
      success: true,
      message:
        "User Registered Successfully",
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




// Login
exports.login = async (req, res) => {

  try {

    const { email, password } = req.body;

    const user = await User.findOne({
      where: { email }
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User Not Found"
      });
    }

    console.log("LOGIN USER =", user.toJSON());

    const match = await bcrypt.compare(
      password,
      user.password
    );

    if (!match) {
      return res.status(400).json({
        success: false,
        message: "Wrong Password"
      });
    }

    const token = jwt.sign(
      {
        id: user.id,
        role: user.role
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "1d"
      }
    );

    res.status(200).json({
      success: true,
      token,
      role: user.role
    });

  } catch (err) {

    console.log(err);

    res.status(500).json({
      success: false,
      message: "Server Error"
    });

  }
};