module.exports = function(app) {
  const auth = require('../controllers/authController');

  app.route('/register')
    .post(auth.register);

  app.route('/login')
    .post(auth.login);

  app.route('/user/:id')
    .get(auth.getUser);

  app.route('/users')
    .get(auth.getUsers);
};

