const bcrypt = require('bcryptjs');
const db = require('../config/db');
const { generateToken } = require('../utils/jwt');

// Role mapping
const roles = {
  1: "HR (Admin)",
  2: "Manager",
  3: "Employee"
};

// 🔹 Register User
exports.registerUser = (req, res) => {
  const { name, email, password, role_id } = req.body;

  const checkQuery = 'SELECT * FROM users WHERE email = ?';
  db.query(checkQuery, [email], (err, result) => {
    if (err) return res.status(500).json({ success: false, message: 'Database error' });
    if (result.length > 0)
      return res.status(400).json({ success: false, message: 'Email already exists' });

    const hashedPassword = bcrypt.hashSync(password, 10);
    const insertQuery = 'INSERT INTO users (name, email, password, role_id) VALUES (?, ?, ?, ?)';
    db.query(insertQuery, [name, email, hashedPassword, role_id], (err) => {
      if (err) return res.status(500).json({ success: false, message: 'Registration failed' });

      res.json({ success: true, message: 'User registered successfully' });
    });
  });
};

// 🔹 Login User
exports.loginUser = (req, res) => {
  const { email, password } = req.body;

  const query = 'SELECT * FROM users WHERE email = ?';
  db.query(query, [email], (err, results) => {
    if (err) return res.status(500).json({ success: false, message: 'Database error' });
    if (results.length === 0)
      return res.status(401).json({ success: false, message: 'Invalid email or password' });

    const user = results[0];
    const isMatch = bcrypt.compareSync(password, user.password);
    if (!isMatch)
      return res.status(401).json({ success: false, message: 'Invalid email or password' });

    const token = generateToken({
      id: user.id,
      email: user.email,
      role_id: user.role_id
    });

    res.json({
      success: true,
      message: 'Login successful',
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role_id: user.role_id,
        role: roles[user.role_id] || "Unknown"
      },
      token
    });
  });
};
