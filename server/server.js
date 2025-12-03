const express = require('express');
const cors = require('cors');
const path = require('path');
const app = express();

// Enable CORS and JSON parsing
app.use(cors());
app.use(express.json());

// Serve static files
app.use(express.static(__dirname));

// Store orders in memory (for demonstration)
const orders = [];

// Order handling endpoint
app.post('/send-order', async (req, res) => {
    try {
        const orderData = req.body;
        
        // Add order number and date
        const order = {
            ...orderData,
            orderNumber: 'ORD-' + Date.now(),
            orderDate: new Date().toLocaleString()
        };

        // Store the order
        orders.push(order);
        console.log('New order received:', order);
        
        res.json({ 
            success: true, 
            message: 'Order received successfully',
            orderNumber: order.orderNumber
        });
    } catch (error) {
        console.error('Error processing order:', error);
        res.status(500).json({ 
            success: false, 
            message: 'Failed to process order', 
            error: error.message 
        });
    }
});

// Get all orders endpoint
app.get('/orders', (req, res) => {
    res.json(orders);
});

// Serve admin page
app.get('/admin', (req, res) => {
    res.sendFile(path.join(__dirname, 'admin.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    console.log(`Admin panel available at http://localhost:${PORT}/admin`);
}); 