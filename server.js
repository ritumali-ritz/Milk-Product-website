const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');
const app = express();

// Enable CORS and JSON parsing
app.use(cors());
app.use(express.json());

// Create a transporter using SMTP
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: 'your-email@gmail.com', // Replace with your Gmail address
        pass: 'your-app-password' // Replace with your Gmail app password
    }
});

// Email sending endpoint
app.post('/send-order-email', async (req, res) => {
    try {
        const orderData = req.body;
        
        // Create email content
        const mailOptions = {
            from: 'your-email@gmail.com', // Replace with your Gmail address
            to: 'macritmac700@gmail.com', // Your store's email
            subject: `New Order #${orderData.orderNumber}`,
            html: `
                <h2>New Order Received</h2>
                <p><strong>Customer Name:</strong> ${orderData.customerName}</p>
                <p><strong>Phone:</strong> ${orderData.phoneNumber}</p>
                <p><strong>Email:</strong> ${orderData.email}</p>
                <p><strong>Address:</strong></p>
                <p>${orderData.address.street}</p>
                <p>${orderData.address.city} - ${orderData.address.pinCode}</p>
                <h3>Order Items:</h3>
                <ul>
                    ${orderData.items.map(item => `
                        <li>${item.name} - ₹${item.price}</li>
                    `).join('')}
                </ul>
                <p><strong>Total Amount:</strong> ₹${orderData.total}</p>
                <p><strong>Payment Method:</strong> ${orderData.paymentMethod}</p>
            `
        };

        // Send email
        await transporter.sendMail(mailOptions);
        
        res.json({ success: true, message: 'Email sent successfully' });
    } catch (error) {
        console.error('Error sending email:', error);
        res.status(500).json({ success: false, message: 'Failed to send email' });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
}); 