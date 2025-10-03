const express = require('express');
const router = express.Router();

// Temporary cafe data (we'll replace with MongoDB later)
let cafes = [
  {
    id: '1',
    name: 'The Daily Grind',
    address: '123 Main Street, Cityville',
    coordinates: { lat: 40.7128, lng: -74.0060 },
    rating: 4.5,
    menu: [
      { id: '1', name: 'Espresso', price: 3.50, category: 'Coffee' },
      { id: '2', name: 'Cappuccino', price: 4.50, category: 'Coffee' },
      { id: '3', name: 'Croissant', price: 2.50, category: 'Pastries' }
    ]
  },
  {
    id: '2', 
    name: 'Bean There',
    address: '456 Oak Avenue, Townsville',
    coordinates: { lat: 40.7282, lng: -74.0776 },
    rating: 4.2,
    menu: [
      { id: '1', name: 'Latte', price: 4.00, category: 'Coffee' },
      { id: '2', name: 'Cold Brew', price: 4.25, category: 'Coffee' },
      { id: '3', name: 'Blueberry Muffin', price: 3.00, category: 'Pastries' }
    ]
  }
];

// @desc    Get all cafes
// @route   GET /api/cafes
// @access  Public
router.get('/', (req, res) => {
  res.json({
    success: true,
    count: cafes.length,
    data: cafes
  });
});

// @desc    Get single cafe
// @route   GET /api/cafes/:id
// @access  Public
router.get('/:id', (req, res) => {
  const cafe = cafes.find(c => c.id === req.params.id);
  
  if (!cafe) {
    return res.status(404).json({
      success: false,
      message: 'Cafe not found'
    });
  }

  res.json({
    success: true,
    data: cafe
  });
});

module.exports = router;