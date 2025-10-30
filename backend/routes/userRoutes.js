const express = require('express');
const router = express.Router();
const User = require('../models/user'); // capital U rakho

// Register or Login
router.post('/login', async (req, res) => {
  const { username } = req.body;
  if (!username) return res.status(400).json({ error: 'Username is required' });

  let user = await User.findOne({ username });  // ✅ yeh ab sahi hai
  if (!user) {
    user = await User.create({ username });
  }

  res.json(user);
});

module.exports = router;
