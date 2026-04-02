const mongoose = require('mongoose');
const User = mongoose.model('Users');

exports.register = async function(req, res) {
  try {
    const existingUser = await User.findOne({ email: req.body.email });

    if (existingUser) {
      return res.status(400).json({ message: "Email already exists" });
    }

    const newUser = new User(req.body);
    const user = await newUser.save();

    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.login = async function(req, res) {
  try {
    const user = await User.findOne({
      email: req.body.email,
      password: req.body.password
    });

    if (!user) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
