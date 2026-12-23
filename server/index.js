const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 5000;
const DATA_FILE = path.join(__dirname, 'cloud_data.json');

// Middleware
app.use(cors());
app.use(express.json());

// Helper function to read saved data from a local JSON file
const readData = () => {
  if (!fs.existsSync(DATA_FILE)) return [];
  return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
};

// GET: Send all saved users to the phone/browser
app.get('/api/users', (req, res) => {
  res.json(readData());
});

// POST: Receive new user info and save it permanently to cloud_data.json
app.post('/api/users', (req, res) => {
  const { name, email, phone } = req.body;
  if (!name || !email) {
    return res.status(400).json({ error: 'Name and email are required' });
  }

  const users = readData();
  const newUser = {
    id: Date.now(),
    name,
    email,
    phone: phone || 'N/A',
    savedAt: new Date().toLocaleString()
  };

  users.push(newUser);
  fs.writeFileSync(DATA_FILE, JSON.stringify(users, null, 2));
  res.status(201).json(newUser);
});

// Start server on 0.0.0.0 so devices on the same Wi-Fi can connect
app.listen(PORT, '0.0.0.0', () => {
  console.log(`✅ Private Cloud Backend running at http://0.0.0:${PORT}`);
});
