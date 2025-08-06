const express = require('express');
const router = express.Router();
const House = require('../models/House');
const { authMiddleware } = require('../middlewares/authMiddleware');

// Create house (landlord only)
router.post('/', authMiddleware, async (req, res) => {
  try {
    if (req.user.role !== 'landlord') {
      return res.status(403).json({ error: 'Only landlords can create houses' });
    }

    const { title, location, videoUrl, monthlyRent, description } = req.body;

    if (!title || !location || !videoUrl || !monthlyRent) {
      return res.status(400).json({ error: 'Title, location, video URL, and monthly rent are required' });
    }

    const house = await House.create({
      title,
      location,
      videoUrl,
      monthlyRent,
      description,
      landlord: req.user.id,
    });

    res.status(201).json(house);
  } catch (err) {
    console.error('House creation failed:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// List houses
router.get('/', async (req, res) => {
  const houses = await House.find();
  res.json(houses);
});

// Get single house
router.get('/:id', async (req, res) => {
  const house = await House.findById(req.params.id);
  if (!house) return res.status(404).json({ error: 'Not found' });
  res.json(house);
});

// Update house (landlord only)
router.put('/:id', authMiddleware, async (req, res) => {
  const house = await House.findById(req.params.id);
  if (!house) return res.status(404).json({ error: 'Not found' });
  if (house.landlord.toString() !== req.user.id) return res.status(403).json({ error: 'Not your house' });
  Object.assign(house, req.body);
  await house.save();
  res.json(house);
});

// Delete house (landlord only)
router.delete('/:id', authMiddleware, async (req, res) => {
  const house = await House.findById(req.params.id);
  if (!house) return res.status(404).json({ error: 'Not found' });
  if (house.landlord.toString() !== req.user.id) return res.status(403).json({ error: 'Not your house' });
  await house.deleteOne();
  res.json({ message: 'Deleted' });
});

module.exports = router;