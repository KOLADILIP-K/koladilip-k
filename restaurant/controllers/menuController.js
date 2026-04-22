const MenuItem = require('../models/MenuItem');

// @desc    Create a new menu item
// @route   POST /api/menu
// @access  Public
const createMenuItem = async (req, res) => {
  try {
    const { name, price, category, available, rating } = req.body;

    // Basic validation is handled by mongoose, but we can do extra checks if needed
    if (!name || isNaN(price) || price < 0 || !category) {
      return res.status(400).json({ error: 'Please provide valid name, price, and category' });
    }

    const menuItem = await MenuItem.create({
      name,
      price,
      category,
      available: available !== undefined ? available : true,
      rating
    });

    res.status(201).json(menuItem);
  } catch (error) {
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(val => val.message);
      return res.status(400).json({ error: messages.join(', ') });
    }
    res.status(500).json({ error: 'Server Error' });
  }
};

// @desc    Get all menu items
// @route   GET /api/menu
// @access  Public
const getAllMenuItems = async (req, res) => {
  try {
    // Advanced filtering
    let query;
    
    // Copy req.query
    const reqQuery = { ...req.query };
    
    // Fields to exclude from normal matching
    const removeFields = ['sort'];
    removeFields.forEach(param => delete reqQuery[param]);

    // Handle boolean available field for querying
    if (reqQuery.available === 'true') {
        reqQuery.available = true;
    } else if (reqQuery.available === 'false') {
        reqQuery.available = false;
    }

    query = MenuItem.find(reqQuery);

    // Sorting
    if (req.query.sort) {
      const sortBy = req.query.sort.split(',').join(' ');
      query = query.sort(sortBy);
    } else {
      query = query.sort('-createdAt'); // Default sort by newest
    }

    const menuItems = await query;
    res.status(200).json(menuItems);
  } catch (error) {
    res.status(500).json({ error: 'Server Error' });
  }
};

// @desc    Get single menu item
// @route   GET /api/menu/:id
// @access  Public
const getMenuItemById = async (req, res) => {
  try {
    const menuItem = await MenuItem.findById(req.params.id);

    if (!menuItem) {
      return res.status(404).json({ error: 'Menu item not found' });
    }

    res.status(200).json(menuItem);
  } catch (error) {
    if (error.name === 'CastError') {
       return res.status(404).json({ error: 'Menu item not found (Invalid ID)' });
    }
    res.status(500).json({ error: 'Server Error' });
  }
};

// @desc    Update menu item
// @route   PUT /api/menu/:id
// @access  Public
const updateMenuItem = async (req, res) => {
  try {
    let menuItem = await MenuItem.findById(req.params.id);

    if (!menuItem) {
      return res.status(404).json({ error: 'Menu item not found' });
    }

    // Optional validation for price
    if (req.body.price !== undefined && (isNaN(req.body.price) || req.body.price < 0)) {
        return res.status(400).json({ error: 'Price must be a positive number' });
    }

    menuItem = await MenuItem.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    res.status(200).json(menuItem);
  } catch (error) {
    if (error.name === 'CastError') {
       return res.status(404).json({ error: 'Menu item not found (Invalid ID)' });
    }
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(val => val.message);
      return res.status(400).json({ error: messages.join(', ') });
    }
    res.status(500).json({ error: 'Server Error' });
  }
};

// @desc    Delete menu item
// @route   DELETE /api/menu/:id
// @access  Public
const deleteMenuItem = async (req, res) => {
  try {
    const menuItem = await MenuItem.findById(req.params.id);

    if (!menuItem) {
      return res.status(404).json({ error: 'Menu item not found' });
    }

    await MenuItem.findByIdAndDelete(req.params.id);

    res.status(200).json({ success: true, message: 'Menu item deleted' });
  } catch (error) {
    if (error.name === 'CastError') {
       return res.status(404).json({ error: 'Menu item not found (Invalid ID)' });
    }
    res.status(500).json({ error: 'Server Error' });
  }
};

module.exports = {
  createMenuItem,
  getAllMenuItems,
  getMenuItemById,
  updateMenuItem,
  deleteMenuItem
};
