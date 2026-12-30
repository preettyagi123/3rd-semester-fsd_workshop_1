require('dotenv').config();
const express = require('express');
const path = require('path');
const connectDB = require('./config/db');

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));
app.use('/api/complaints', require('./routes/complaintRoutes'));

// All errors are handled here
app.use((err, req, res, next) => {
  if (['ValidationError', 'CastError'].includes(err.name) || err.type === 'entity.parse.failed')
    return res.status(400).json({ error: err.name === 'CastError' ? 'Invalid ID' : err.message });
  console.error(err);
  res.status(500).json({ error: 'Server error' });
});

const PORT = process.env.PORT || 3000;
connectDB()
  .then(() => app.listen(PORT, () => console.log(`Running on http://localhost:${PORT}`)))
  .catch(err => { console.error('MongoDB connection failed:', err.message); process.exit(1); });
