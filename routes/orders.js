const express = require('express');
const router = express.Router();

// Temporary orders storage
let orders = [];

// @desc    Create new order
// @route   POST /api/orders
// @access  Public
router.post('/', (req, res) => {
  try {
    const { cafeId, customerName, items, totalAmount, estimatedReadyTime } = req.body;

    // Validation
    if (!cafeId || !customerName || !items || !totalAmount || !estimatedReadyTime) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields'
      });
    }

    // Create order
    const order = {
      id: Date.now().toString(),
      cafeId,
      customerName,
      items,
      totalAmount,
      estimatedReadyTime: new Date(estimatedReadyTime),
      status: 'pending', // pending, accepted, ready, completed
      createdAt: new Date()
    };

    orders.push(order);

    res.status(201).json({
      success: true,
      message: 'Order created successfully',
      data: order
    });

  } catch (error) {
    console.error('Create order error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while creating order'
    });
  }
});

// @desc    Get all orders for a cafe
// @route   GET /api/orders/cafe/:cafeId
// @access  Public
router.get('/cafe/:cafeId', (req, res) => {
  const cafeOrders = orders.filter(order => order.cafeId === req.params.cafeId);
  
  res.json({
    success: true,
    count: cafeOrders.length,
    data: cafeOrders
  });
});

// @desc    Update order status
// @route   PATCH /api/orders/:orderId
// @access  Public
router.patch('/:orderId', (req, res) => {
  try {
    const { status } = req.body;
    const order = orders.find(o => o.id === req.params.orderId);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    order.status = status;
    order.updatedAt = new Date();

    res.json({
      success: true,
      message: 'Order status updated',
      data: order
    });

  } catch (error) {
    console.error('Update order error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while updating order'
    });
  }
});

module.exports = router;