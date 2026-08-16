import Order from "../models/Order.js";

// =========================
// CREATE ORDER
// =========================

export const createOrder = async (req, res) => {
  try {
    const {
      customerName,
      email,
      items,
      paymentMethod,
    } = req.body;

    // Validate basic details
    if (
      !customerName ||
      !email ||
      !Array.isArray(items) ||
      items.length === 0 ||
      !paymentMethod
    ) {
      return res.status(400).json({
        message: "Required order details are missing",
      });
    }

    // Calculate total on backend
    const calculatedTotal = items.reduce(
      (sum, item) =>
        sum + Number(item.price || 0),
      0
    );

    if (calculatedTotal <= 0) {
      return res.status(400).json({
        message: "Invalid order total",
      });
    }

    // Create order
    const order = await Order.create({
      user: req.userId,
      customerName,
      email,
      items,
      totalAmount: calculatedTotal,
      paymentMethod,
      status: "Completed",
    });

    return res.status(201).json({
      message: "Order created successfully",
      order,
    });

  } catch (error) {
    console.error("Create order error:", error);

    return res.status(500).json({
      message: "Failed to create order",
      error: error.message,
    });
  }
};


// =========================
// GET MY ORDERS
// =========================

export const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({
      user: req.userId,
    }).sort({
      createdAt: -1,
    });

    return res.status(200).json({
      orders,
    });

  } catch (error) {
    console.error("Get orders error:", error);

    return res.status(500).json({
      message: "Failed to fetch orders",
      error: error.message,
    });
  }
};