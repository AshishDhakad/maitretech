const Order = require("../models/Order");
const Cart = require("../models/Cart");

// @desc    Place an order (checkout)
// @route   POST /api/orders/checkout
// @access  Private
const checkout = async (req, res) => {
  try {
    const { deliveryAddress, paymentMethod = "cash_on_delivery", note = "" } = req.body;

    // // Validate delivery address
    // const { fullName, phone, street, city, state, zipCode } = deliveryAddress || {};
    // if (!fullName || !phone || !street || !city || !state || !zipCode) {
    //   return res.status(400).json({
    //     success: false,
    //     message: "All delivery address fields are required (fullName, phone, street, city, state, zipCode).",
    //   });
    // }

    // // Get user's cart
    const cart = await Cart.findOne({ user: req.user.id }).populate(
      "items.product",
      "name price image"
    );

    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ success: false, message: "Your cart is empty." });
    }

    // // Build order items from cart
    const orderItems = cart.items.map((item) => ({
      product: item.product._id,
      name: item.product.name,
      image: item.product.image,
      price: item.price,
      quantity: item.quantity,
    }));

    // // Create the order
    const order = await Order.create({
      user: req.user.id,
      items: orderItems,
      totalAmount: cart.totalAmount,
      // deliveryAddress: { fullName, phone, street, city, state, zipCode },
      // paymentMethod,
      note,
    });

    // // Clear the cart after successful order
    cart.items = [];
    await cart.save();

    res.status(201).json({
      success: true,
      message: "Order placed successfully!",
      // order,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get all orders of logged-in user
// @route   GET /api/orders
// @access  Private
const getMyOrders = async (req, res) => {
  try {
    // const orders = await Order.find({ user: req.user.id }).sort({ createdAt: -1 });
    const orders = await Order.find({ user: req.user.id })
  .populate("items.product", "name price image")
  .sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: orders.length, orders });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get single order by ID
// @route   GET /api/orders/:id
// @access  Private
const getOrderById = async (req, res) => {
  try {
    // const order = await Order.findById(req.params.id);
    const order = await Order.findById(req.params.id)
  .populate("items.product", "name price image");

    if (!order) {
      return res.status(404).json({ success: false, message: "Order not found." });
    }

    // Make sure the order belongs to the logged-in user
    if (order.user.toString() !== req.user.id) {
      return res.status(403).json({ success: false, message: "Not authorized to view this order." });
    }

    res.status(200).json({ success: true, order });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Cancel an order
// @route   PUT /api/orders/:id/cancel
// @access  Private
const cancelOrder = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ success: false, message: "Order not found." });
    }

    if (order.user.toString() !== req.user.id) {
      return res.status(403).json({ success: false, message: "Not authorized." });
    }

    if (order.status !== "pending") {
      return res.status(400).json({
        success: false,
        message: `Order cannot be cancelled. Current status: ${order.status}.`,
      });
    }

    order.status = "cancelled";
    await order.save();

    res.status(200).json({ success: true, message: "Order cancelled.", order });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { checkout, getMyOrders, getOrderById, cancelOrder };
