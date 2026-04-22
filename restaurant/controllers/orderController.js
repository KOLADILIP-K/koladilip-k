const Order = require('../models/Order');
const MenuItem = require('../models/MenuItem');

// @desc    Create new order
// @route   POST /api/orders
// @access  Public
const createOrder = async (req, res) => {
  try {
    const { items } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ error: 'No order items' });
    }

    let totalPrice = 0;
    const validatedItems = [];

    // Calculate total price by fetching items from DB to prevent tampering
    for (const item of items) {
      const dbItem = await MenuItem.findById(item.menuItemId);
      if (!dbItem) {
        return res.status(404).json({ error: `Menu item with ID ${item.menuItemId} not found` });
      }
      if (!dbItem.available) {
         return res.status(400).json({ error: `Menu item ${dbItem.name} is currently unavailable` });
      }

      const itemQuantity = item.quantity || 1;
      totalPrice += dbItem.price * itemQuantity;

      validatedItems.push({
        menuItemId: item.menuItemId,
        quantity: itemQuantity
      });
    }

    const order = await Order.create({
      items: validatedItems,
      totalPrice
    });

    res.status(201).json(order);
  } catch (error) {
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(val => val.message);
      return res.status(400).json({ error: messages.join(', ') });
    }
    res.status(500).json({ error: 'Server Error' });
  }
};

// @desc    Get all orders
// @route   GET /api/orders
// @access  Public
const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate('items.menuItemId', 'name price')
      .sort('-createdAt');
    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({ error: 'Server Error' });
  }
};

// @desc    Get order by ID
// @route   GET /api/orders/:id
// @access  Public
const getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
       .populate('items.menuItemId', 'name price category');

    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    res.status(200).json(order);
  } catch (error) {
    if (error.name === 'CastError') {
       return res.status(404).json({ error: 'Order not found (Invalid ID)' });
    }
    res.status(500).json({ error: 'Server Error' });
  }
};

// @desc    Update order status
// @route   PUT /api/orders/:id
// @access  Public
const updateOrder = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    order.status = req.body.status || order.status;
    await order.save();

    res.status(200).json(order);
  } catch (error) {
    if (error.name === 'CastError') {
       return res.status(404).json({ error: 'Order not found (Invalid ID)' });
    }
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(val => val.message);
      return res.status(400).json({ error: messages.join(', ') });
    }
    res.status(500).json({ error: 'Server Error' });
  }
};

// @desc    Delete order
// @route   DELETE /api/orders/:id
// @access  Public
const deleteOrder = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    await Order.findByIdAndDelete(req.params.id);
    res.status(200).json({ success: true, message: 'Order deleted' });
  } catch (error) {
    res.status(500).json({ error: 'Server Error' });
  }
};

module.exports = {
  createOrder,
  getAllOrders,
  getOrderById,
  updateOrder,
  deleteOrder
};
