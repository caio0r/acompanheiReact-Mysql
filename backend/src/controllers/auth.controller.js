
const { User } = require('../models');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const secretKey = process.env.JWT_SECRET || 'your_secret_key'; // In production, always use env var

exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Find user
        // For the initial admin, we might seed it with a specific email like 'admin@medcred.com' or just username 'admin'
        // The model defines 'email' as unique. Let's assume 'admin@medcred.com' for the default admin.
        const user = await User.findOne({ where: { email } });
        if (!user) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        // Check password
        const isMatch = await bcrypt.compare(password, user.password_hash);
        if (!isMatch) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        // Generate token
        const token = jwt.sign({ id: user.id, role: user.role }, secretKey, { expiresIn: '8h' });

        res.json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
