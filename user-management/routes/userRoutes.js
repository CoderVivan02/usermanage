import express from "express";
import User from "../models/user.js";   // ⚠️ make sure filename matches (User.js)

const router = express.Router();


// 🟢 CREATE USER (POST)
router.post("/", async (req, res) => {
  try {
    const user = new User(req.body);
    const savedUser = await user.save();
    res.status(201).json(savedUser);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});


// 🟢 GET ALL USERS
router.get("/", async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// 🟢 UPDATE USER BY ID
router.put("/:id", async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(user);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});


// 🟢 DELETE USER BY ID
router.delete("/:id", async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: "User deleted" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});


// 🔥 SEARCH BY NAME (regex)
router.get("/search/name", async (req, res) => {
  try {
    const { name } = req.query;

    const users = await User.find({
      name: { $regex: name, $options: "i" }
    });

    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// 🔥 FILTER BY EMAIL & AGE
router.get("/filter", async (req, res) => {
  try {
    const { email, age } = req.query;

    const users = await User.find({
      email,
      age
    });

    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// 🔥 FIND BY HOBBIES
router.get("/hobbies", async (req, res) => {
  try {
    const { hobby } = req.query;

    const users = await User.find({
      hobbies: hobby
    });

    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// 🔥 TEXT SEARCH ON BIO
router.get("/search/bio", async (req, res) => {
  try {
    const { text } = req.query;

    const users = await User.find({
      $text: { $search: text }
    });

    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/explain", async (req, res) => {
  try {
    const result = await User.find({ name: "Vivan" })
      .explain("executionStats");

    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


export default router;