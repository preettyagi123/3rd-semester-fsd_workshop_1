const mongoose = require('mongoose');
const text = max => ({ type: String, required: true, trim: true, maxlength: max });

const schema = new mongoose.Schema({
  studentName: text(60),
  rollNo: text(20),
  title: text(100),
  description: text(1000),
  location: text(100),
  category: { type: String, required: true, enum: ['Electrical', 'Cleaning', 'Infrastructure', 'Internet/Wi-Fi', 'Water', 'Other'] },
  status: { type: String, enum: ['Pending', 'In Progress', 'Resolved'], default: 'Pending' },
  resolvedAt: Date
}, { timestamps: true }); // adds createdAt and updatedAt

module.exports = mongoose.model('Complaint', schema);
