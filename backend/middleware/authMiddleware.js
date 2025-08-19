const jwt = require('jsonwebtoken');

const protect = (roles = []) => {
    // roles can be a single role string like 'admin' or array ['admin']
    if (typeof roles === 'string') roles = [roles];

    return (req, res, next) => {
        try {
            const authHeader = req.headers.authorization;
            if (!authHeader || !authHeader.startsWith('Bearer ')) {
                return res.status(401).json({ message: 'No token provided' });
            }

            const token = authHeader.split(' ')[1];
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            // decoded should contain id and role
            req.user = { id: decoded.id, role: decoded.role };

            if (roles.length && !roles.includes(req.user.role)) {
                return res.status(403).json({ message: 'Forbidden: insufficient role' });
            }

            next();
        } catch (err) {
            console.error(err);
            return res.status(401).json({ message: 'Invalid or expired token' });
        }
    };
};

module.exports = protect;
