const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Endpoint untuk mendapatkan data transaksi dummy
app.get('/api/transactions', (req, res) => {
    const transactions = [
        {
            id: 1,
            from: '0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb',
            to: '0x8ba1f109551bD432803012645Ac136ddd64DBA72',
            amount: '0.5 ETH',
            timestamp: '2024-01-15 10:30:00'
        },
        {
            id: 2,
            from: '0x95cED938F7991cd0dFcb48F0a06a40FA1aF46EBC',
            to: '0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb',
            amount: '1.2 ETH',
            timestamp: '2024-01-15 11:45:00'
        },
        {
            id: 3,
            from: '0x8ba1f109551bD432803012645Ac136ddd64DBA72',
            to: '0x95cED938F7991cd0dFcb48F0a06a40FA1aF46EBC',
            amount: '0.8 ETH',
            timestamp: '2024-01-15 14:20:00'
        }
    ];
    
    res.json({
        success: true,
        data: transactions
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
