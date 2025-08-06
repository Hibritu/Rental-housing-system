const express = require('express');
const router = express.Router();
const Application = require('../models/Application');
const House = require('../models/House');
const { authMiddleware } = require('../middlewares/authMiddleware');

// Tenant applies to rent
router.post('/:houseId/apply', authMiddleware, async (req, res) => {
  if (req.user.role !== 'tenant') {
    return res.status(403).json({ error: 'Only tenants can apply' });
  }

  const house = await House.findById(req.params.houseId);
  if (!house) {
    return res.status(404).json({ error: 'House not found' });
  }

  // Check if house is already rented
  if (house.rented) {
    return res.status(400).json({ error: 'Sorry, this house is already rented.' });
  }

  const { status, phone, notes } = req.body;

  if (!status) return res.status(400).json({ error: 'Status is required' });
  if (!phone) return res.status(400).json({ error: 'Phone number is required' });
  if (!notes) return res.status(400).json({ error: 'Notes are required' });

  const app = await Application.create({
    house: house._id,
    tenant: req.user.id,
    status,
    phone,
    notes,
  });

  return res.json({
    message: '🎉 Application sent successfully! We’ll contact you shortly.',
    application: app,
  });
});


// Landlord views applications
router.get('/', authMiddleware, async (req, res) => {
  if (req.user.role !== 'landlord') return res.status(403).json({ error: 'Only landlords can view applications' });
  const apps = await Application.find().populate('house tenant');
  res.json(apps);
});
// Tenant views their own applications


// Approve/reject application
router.patch('/:id/:action', authMiddleware, async (req, res) => {
  if (req.user.role !== 'landlord') {
    return res.status(403).json({ error: 'Only landlords can approve/reject' });
  }

  const app = await Application.findById(req.params.id);
  if (!app) return res.status(404).json({ error: 'Application not found' });

  if (!['approve', 'reject'].includes(req.params.action)) {
    return res.status(400).json({ error: 'Invalid action' });
  }

  app.status = req.params.action === 'approve' ? 'approved' : 'rejected';
  await app.save();

  // If approved, update house rented status to true
  if (app.status === 'approved') {
    const house = await House.findById(app.house);
    if (house) {
      house.rented = true;
      await house.save();
    }
  }

  res.json(app);
});


module.exports = router;