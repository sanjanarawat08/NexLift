require("dotenv").config();

const db = require("../config/firebase");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

//
// 👉 SIGNUP
//
const signup = async (req, res) => {
  try {
    const { name, email, password, userType } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "Name, email and password are required",
      });
    }

    // 🔎 Check existing user
    const userSnapshot = await db
      .collection("users")
      .where("email", "==", email)
      .get();

    if (!userSnapshot.empty) {
      return res.status(400).json({
        success: false,
        message: "User already exists",
      });
    }

    // 🔐 Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // 📦 Save user
    const docRef = await db.collection("users").add({
      name,
      email,
      password: hashedPassword,
      userType: userType || "user",
      createdAt: new Date(),
    });

    return res.status(201).json({
      success: true,
      message: "User registered successfully",
      userId: docRef.id,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

//
// 👉 LOGIN
//
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    console.log("Login attempt:", email);

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required",
      });
    }

    // ✅ ADMIN LOGIN (FROM .env)
   
   // DEBUG (remove later)
console.log("ENV ADMIN:", process.env.ADMIN_EMAIL);
console.log("ENV PASS:", process.env.ADMIN_PASSWORD);
if (
  email.trim().toLowerCase() ===
    process.env.ADMIN_EMAIL?.trim().toLowerCase() &&
  password.trim() === process.env.ADMIN_PASSWORD?.trim()
)
{
      const token = jwt.sign(
        { userId: "admin-id", userType: "admin" },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRE }
      );

      return res.status(200).json({
        success: true,
        message: "Admin login successful",
        token,
        user: {
          id: "admin-id",
          name: "Admin",
          email: process.env.ADMIN_EMAIL,
          userType: "admin",
        },
      });
    }

    // ✅ NORMAL USER LOGIN
    
    const userSnapshot = await db
      .collection("users")
      .where("email", "==", email)
      .get();

    if (userSnapshot.empty) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    const userDoc = userSnapshot.docs[0];
    const user = userDoc.data();

    // 🔐 Check password
    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    // 🔑 Generate JWT
    const token = jwt.sign(
      { userId: userDoc.id, userType: user.userType },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRE }
    );

    return res.status(200).json({
      success: true,
      message: "Login successful",
      token,
      user: {
        id: userDoc.id,
        name: user.name,
        email: user.email,
        userType: user.userType,
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

//
// 👉 GET USER PROFILE (Protected)
//
const getUserProfile = async (req, res) => {
  try {
    const userId = req.user.userId;

    const userDoc = await db.collection("users").doc(userId).get();

    if (!userDoc.exists) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const user = userDoc.data();
    delete user.password;

    return res.status(200).json({
      success: true,
      data: {
        id: userDoc.id,
        ...user,
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

//
// ✅ EXPORTS
//
module.exports = {
  signup,
  login,
  getUserProfile,
};