const jwt = require('jsonwebtoken');
const SECRET = 'mysecretkey'; // use .env in production

exports.generateToken = (user) => {
  return jwt.sign(
    { id: user.id, email: user.email },
    SECRET,
    { expiresIn: '2h' }
  );
};
