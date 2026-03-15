const mongoose = require('mongoose');

const hotelSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Hotel name is required'],
      trim: true
    },
    type: {
      type: String,
      required: true,
      enum: ['hotel', 'resort', 'villa', 'boutique', 'hostel', 'apartment']
    },
    city: {
      type: String,
      required: true
    },
    country: {
      type: String,
      required: true
    },
    address: {
      type: String,
      required: true
    },
    distance: {
      type: String,
      required: true
    },
    photos: [String],
    description: {
      type: String,
      required: true
    },
    rating: {
      type: Number,
      min: 0,
      max: 5,
      default: 0
    },
    reviewCount: {
      type: Number,
      default: 0
    },
    amenities: [String],
    pricePerNight: {
      type: Number,
      required: true
    },
    featured: {
      type: Boolean,
      default: false
    },
    cheapestPrice: {
      type: Number,
      required: true
    },
    rooms: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Room'
      }
    ]
  },
  { timestamps: true }
);

module.exports = mongoose.model('Hotel', hotelSchema);
