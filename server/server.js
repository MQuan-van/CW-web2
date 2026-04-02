const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');

const app = express();

global.Vocab = require('./api/models/vocabModel');
global.Users = require('./api/models/userModel');
const User = mongoose.model('Users');

const routes = require('./api/routes/vocabRoutes');
const authRoutes = require('./api/routes/authRoutes');

mongoose.Promise = global.Promise;
mongoose.connect('mongodb://localhost:27017/vocab-builder', {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

const port = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

routes(app);
authRoutes(app);

async function fixUserRoles() {
  try {
    // Update users with 'staff' role to 'user'
    await User.updateMany(
      { role: 'staff' },
      { role: 'user' }
    );
    
    // Update users without role to 'user'
    await User.updateMany(
      { $or: [{ role: null }, { role: undefined }, { role: '' }] },
      { role: 'user' }
    );
    console.log('User roles fixed');
  } catch (error) {
    console.log('Error fixing user roles:', error.message);
  }
}

async function ensureAdminAccount() {
  try {
    const existingAdmin = await User.findOne({ email: 'admin@gmail.com' });

    if (!existingAdmin) {
      await User.create({
        fullName: 'Admin',
        email: 'admin@gmail.com',
        password: 'Admin123456',
        role: 'admin'
      });
      console.log('Default admin created: admin@gmail.com / Admin123456');
    } else {
      console.log('Admin account already exists');
    }
  } catch (error) {
    console.log('Error creating default admin:', error.message);
  }
}


// app.use((req, res) => {
//   res.status(404).send({ url: `${req.originalUrl} not found` });
// });

// app.listen(port, () => {
//   console.log(`Server started on port ${port}`);
// });
// ensureAdminAccount();
app.use((req, res) => {
  res.status(404).send({ url: `${req.originalUrl} not found` });
});

app.listen(port, async () => {
  console.log(`Server started on port ${port}`);
  await ensureAdminAccount();
});