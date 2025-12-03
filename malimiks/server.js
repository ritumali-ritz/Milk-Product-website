const express = require('express');
const nodemailer = require('nodemailer');
const app = express();

app.use(express.json());

app.post('/api/send-order', async (req, res) => {
    const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: 'your-email@gmail.com',
            pass: 'your-app-password'
        }
    });

    const mailOptions = {
        from: 'your-email@gmail.com',
        to: 'macritmac700@gmail.com',
        subject: `New Order - ${req.body.orderNumber}`,
        html: `
            <h2>New Order Received</h2>
            <p><strong>Customer:</strong> ${req.body.customerName}</p>
            <p><strong>Phone:</strong> ${req.body.phoneNumber}</p>
            <p><strong>Email:</strong> ${req.body.email}</p>
            <p><strong>Address:</strong><br>
            ${req.body.address.street}<br>
            ${req.body.address.city} - ${req.body.address.pinCode}</p>
            <h3>Order Items:</h3>
            <ul>
                ${req.body.items.map(item => `
                    <li>${item.name} - ₹${item.price}</li>
                `).join('')}
            </ul>
            <p><strong>Total Amount:</strong> ₹${req.body.total}</p>
            <p><strong>Payment Method:</strong> ${req.body.paymentMethod}</p>
        `
    };

    try {
        await transporter.sendMail(mailOptions);
        res.json({ success: true });
    } catch (error) {
        res.status(500).json({ error: 'Failed to send email' });
    }
});

app.listen(3000, () => {
    console.log('Server running on port 3000');
}); 