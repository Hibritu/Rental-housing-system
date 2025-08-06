// models/houseModel.js
const mongoose = require('mongoose');

const houseSchema = new mongoose.Schema({
  title: { type: String, required: true },
  location: { type: String, required: true },
  videoUrl: { type: String, required: true },
  monthlyRent: { type: Number, required: true },
  description: { type: String, required: true },
 rented: { type: Boolean, default: false },
  landlord: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
}, { timestamps: true });

module.exports = mongoose.model('House', houseSchema);
