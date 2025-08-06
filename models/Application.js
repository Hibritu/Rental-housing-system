const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema({
  house: { type: mongoose.Schema.Types.ObjectId, ref: 'House', required: true },
  tenant: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' },
  phone: { type: String, required: true },
  notes: { type: String, required: true }
});

module.exports = mongoose.model('Application', applicationSchema);
