require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const Complaint = require('./models/Complaint');

// title, category, location, status
const rows = [
  ['Fan not working', 'Electrical', 'Block A, Room 101', 'Pending'],
  ['Tube light flickering', 'Electrical', 'Library', 'In Progress'],
  ['Washroom not cleaned', 'Cleaning', 'Block B, 2nd floor', 'Pending'],
  ['Dustbins overflowing', 'Cleaning', 'Canteen', 'Resolved'],
  ['Broken bench', 'Infrastructure', 'Block C, Room 204', 'Pending'],
  ['Window glass cracked', 'Infrastructure', 'Lab 3', 'In Progress'],
  ['Wi-Fi very slow', 'Internet/Wi-Fi', 'Hostel common room', 'Pending'],
  ['Water cooler not working', 'Water', 'Block A, Ground floor', 'Resolved'],
  ['Leaking tap', 'Water', 'Block D washroom', 'Pending'],
  ['Projector remote missing', 'Other', 'Seminar hall', 'Resolved']
];

(async () => {
  await connectDB();
  if (await Complaint.countDocuments()) console.log('Database already has data, nothing added.');
  else {
    await Complaint.insertMany(rows.map(([title, category, location, status], i) => ({
      title, category, location, status,
      studentName: `Demo Student ${i + 1}`, rollNo: `DEMO${i + 1}`,
      description: `${title} at ${location}. Please look into it.`,
      resolvedAt: status === 'Resolved' ? new Date() : undefined
    })));
    console.log('Added sample complaints.');
  }
  await mongoose.disconnect();
})().catch(err => { console.error(err.message); process.exit(1); });
