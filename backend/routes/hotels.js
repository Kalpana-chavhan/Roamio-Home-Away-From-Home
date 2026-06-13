const express = require('express');
const router = express.Router();
const Hotel = require('../models/Hotel');
const { protect, adminOnly } = require('../middleware/auth');

// GET all hotels with filters
router.get('/', async (req, res) => {
  try {
    const { city, type, min, max, featured, limit = 10, page = 1 } = req.query;
    const query = {};

    if (city) query.city = { $regex: city, $options: 'i' };
    if (type) query.type = type;
    if (featured) query.featured = featured === 'true';
    if (min || max) {
      query.cheapestPrice = {};
      if (min) query.cheapestPrice.$gte = Number(min);
      if (max) query.cheapestPrice.$lte = Number(max);
    }

    const total = await Hotel.countDocuments(query);
    const hotels = await Hotel.find(query)
      .limit(Number(limit))
      .skip((Number(page) - 1) * Number(limit))
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: hotels.length,
      total,
      page: Number(page),
      pages: Math.ceil(total / Number(limit)),
      hotels
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// GET hotels by city count
router.get('/count/bycity', async (req, res) => {
  try {
    const cities = req.query.cities?.split(',') || [];
    const counts = await Promise.all(
      cities.map((city) => Hotel.countDocuments({ city }))
    );
    res.json({ success: true, counts });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// GET hotels by type count
router.get('/count/bytype', async (req, res) => {
  try {
    const types = ['hotel', 'resort', 'villa', 'boutique', 'hostel', 'apartment'];
    const counts = await Promise.all(
      types.map(async (type) => ({
        type,
        count: await Hotel.countDocuments({ type })
      }))
    );
    res.json({ success: true, counts });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// GET hotel by ID
router.get('/:id', async (req, res) => {
  try {
    const hotel = await Hotel.findById(req.params.id).populate('rooms');
    if (!hotel)
      return res
        .status(404)
        .json({ success: false, message: 'Hotel not found' });
    res.json({ success: true, hotel });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// POST create hotel (admin)
router.post('/', protect, adminOnly, async (req, res) => {
  try {
    const hotel = await Hotel.create(req.body);
    res.status(201).json({ success: true, hotel });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
});

// PUT update hotel (admin)
router.put('/:id', protect, adminOnly, async (req, res) => {
  try {
    const hotel = await Hotel.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!hotel)
      return res
        .status(404)
        .json({ success: false, message: 'Hotel not found' });
    res.json({ success: true, hotel });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
});

// DELETE hotel (admin)
router.delete('/:id', protect, adminOnly, async (req, res) => {
  try {
    const hotel = await Hotel.findByIdAndDelete(req.params.id);
    if (!hotel)
      return res
        .status(404)
        .json({ success: false, message: 'Hotel not found' });
    res.json({ success: true, message: 'Hotel deleted' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
