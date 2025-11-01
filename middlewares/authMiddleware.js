const JWT = require('jsonwebtoken');

module.exports = (req, res, next) => {
    try {
        const token = req.header('Authorization').split(" ")[1]
        JWT.verify(token, process.env.JWT_SECRET, (err, decoded) => {
        if (err) {
            return res.status(401).send({
                success: false,
                message: 'Unauthorized Access'
            });
        } else {
            req.body.userID = decoded.id;
            next();
        }
    });
    } catch (error) {
        return res.status(401).send({
            success: false,
            message: "Auth failed"
        });
    }  
}