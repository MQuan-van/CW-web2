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
// new 
exports.getUser = async function(req, res) {
  try {
    // console.log('Get user called with ID:', req.params.id);
    const user = await User.findById(req.params.id);
    // console.log('User found:', user);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json(user);
  } catch (err) {
    console.error('Error fetching user:', err);
    res.status(500).json({ message: err.message });
  }
};
// exports.getUsers = async function(req, res) {
//   try {
//     const users = await User.find({role: 'user'}); // Fetch only users with role 'user'
//     res.json(users);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// };
exports.getUsers = async function(req, res) {
  try {
    const users = await User.find(
      { role: 'user' },
      'fullName email role'
    ).lean();

    const problems = await Problem.find({}, 'Id UserId').lean();

    const usersWithProblemCodes = users.map(user => {
      const matchedProblems = problems.filter(
        problem => String(problem.UserId) === String(user._id)
      );

      return {
        ...user,
        problemCodes: matchedProblems.map(problem => problem.Id)
      };
    });

    res.json(usersWithProblemCodes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};