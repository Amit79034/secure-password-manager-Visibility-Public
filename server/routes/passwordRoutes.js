import express from "express";
import CryptoJS from "crypto-js";
import Password from "../models/Password.js";
import protect from "../middleware/authMiddleware.js";

const router = express.Router();

/* ==========================
   GET ALL PASSWORDS
   GET /api/passwords
========================== */

router.get("/", protect, async (req, res) => {
  try {
    const passwords = await Password.find({ user: req.user._id }).sort({
      createdAt: -1,
    });

    const decryptedPasswords = passwords.map((item) => ({
      _id: item._id,
      account: item.account,
      username: item.username,
      password: CryptoJS.AES.decrypt(
        item.password,
        process.env.AES_SECRET
      ).toString(CryptoJS.enc.Utf8),
      createdAt: item.createdAt,
    }));

    res.json(decryptedPasswords);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

/* ==========================
   ADD PASSWORD
   POST /api/passwords
========================== */

router.post("/", protect, async (req, res) => {
  try {
    const { account, username, password } = req.body;

    if (!account || !username || !password) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    // Encrypt before saving
    const encryptedPassword = CryptoJS.AES.encrypt(
      password,
      process.env.AES_SECRET
    ).toString();

    const newPassword = await Password.create({
      user: req.user._id,
      account,
      username,
      password: encryptedPassword,
    });

    res.status(201).json({
      message: "Password saved securely",
      password: newPassword,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

/* ==========================
   UPDATE PASSWORD
   PUT /api/passwords/:id
========================== */

router.put("/:id", protect, async (req, res) => {
  try {
    const { account, username, password } = req.body;

    const existingPassword = await Password.findOne({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!existingPassword) {
      return res.status(404).json({
        message: "Password not found",
      });
    }

    // Encrypt updated password
    const encryptedPassword = CryptoJS.AES.encrypt(
      password,
      process.env.AES_SECRET
    ).toString();

    existingPassword.account = account;
    existingPassword.username = username;
    existingPassword.password = encryptedPassword;

    await existingPassword.save();

    res.json({
      message: "Password updated successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

/* ==========================
   DELETE PASSWORD
   DELETE /api/passwords/:id
========================== */

router.delete("/:id", protect, async (req, res) => {
  try {
    const deletedPassword = await Password.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!deletedPassword) {
      return res.status(404).json({
        message: "Password not found",
      });
    }

    res.json({
      message: "Password deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

export default router;