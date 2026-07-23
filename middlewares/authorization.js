const jwt = require('jsonwebtoken');
const User = require('../models/User');

function autorization(req, res, next) {
    console.log('Authorization middleware invoked'); // Log when the middleware is called
    const authHeader = req.headers['authorization'];
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ message: 'Authorization token required' });
    }
    
    const token = authHeader.substring(7); // Remove 'Bearer ' prefix
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch (error) {
        return res.status(401).json({ message: 'Invalid authorization token' });
    }
}

module.exports = autorization;