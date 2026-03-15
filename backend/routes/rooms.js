const express = require('express');
const router = express.Router();
const Room = require('../models/Room');
const Hotel = require('../models/Hotel');
const { protect, adminOnly } = require('../middleware/auth');

// GET all rooms for a hotel
router.get('/hotel/:hotelId', async (req, res) => {
  try {
    const rooms = await Room.find({ hotel: req.params.hotelId });
    res.json({ success: true, rooms });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// GET room by ID
router.get('/:id', async (req, res) => {
  try {
    const room = await Room.findById(req.params.id);
    if (!room)
      return res.status(404).json({ success: false, message: 'Room not found' });
    res.json({ success: true, room });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// POST create room (admin)
router.post('/:hotelId', protect, adminOnly, async (req, res) => {
  try {
    const room = await Room.create({ ...req.body, hotel: req.params.hotelId });
    await Hotel.findByIdAndUpdate(req.params.hotelId, {
      $push: { rooms: room._id }
    });
    res.status(201).json({ success: true, room });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
});

// PUT update room availability (book specific room number dates)
router.put('/availability/:id', protect, async (req, res) => {
  try {
    const { dates, roomNumberId } = req.body;
    await Room.updateOne(
      { 'roomNumbers._id': roomNumberId },
      { $push: { 'roomNumbers.$.unavailableDates': { $each: dates } } }
    );
    res.json({ success: true, message: 'Room availability updated' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
