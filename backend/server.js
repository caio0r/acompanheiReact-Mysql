
const express = require('express');
const cors = require('cors');
const { connectDB } = require('./src/config/db');

require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Routes will be imported here

app.use('/api', require('./src/routes/api.routes'));


app.get('/', (req, res) => {
    res.send('Medical Credentialing API is running');
});

const startServer = async () => {
    await connectDB();
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
};

startServer();
