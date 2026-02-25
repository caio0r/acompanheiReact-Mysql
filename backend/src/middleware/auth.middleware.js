
const jwt = require('jsonwebtoken');

const secretKey = process.env.JWT_SECRET || 'your_secret_key';

const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

    if (!token) {
        console.log('Auth Middleware: No token found in headers', req.headers);
        return res.status(401).json({ error: 'Access denied - No token' });
    }

    jwt.verify(token, secretKey, (err, user) => {
        if (err) {
            console.log('Auth Middleware: Token verification failed', err.message);
            return res.status(403).json({ error: 'Invalid token' });
        }
        req.user = user;
        next();
    });
};

module.exports = authenticateToken;
