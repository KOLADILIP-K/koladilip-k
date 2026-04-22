const mongoose = require('mongoose');
const Counter = require('./Counter');

const menuItemSchema = new mongoose.Schema({
  _id: {
    type: Number
  },
  name: {
    type: String,
    required: [true, 'Please provide a menu item name']
  },
  price: {
    type: Number,
    required: [true, 'Please provide a price'],
    min: [0, 'Price must be a positive number']
  },
  category: {
    type: String,
    required: [true, 'Please provide a category']
  },
  available: {
    type: Boolean,
    default: true
  },
  rating: {
    type: Number,
    min: [0, 'Rating cannot be less than 0'],
    max: [5, 'Rating cannot be more than 5']
  }
}, {
  timestamps: true // Adds createdAt and updatedAt
});

// Auto-increment hook
menuItemSchema.pre('save', async function() {
  const doc = this;
  if (doc.isNew) {
    const counter = await Counter.findByIdAndUpdate(
      { _id: 'menuItemId' },
      { $inc: { seq: 1 } },
      { new: true, upsert: true, returnDocument: 'after' }
    );
    doc._id = counter.seq;
  }
});

module.exports = mongoose.model('MenuItem', menuItemSchema);
