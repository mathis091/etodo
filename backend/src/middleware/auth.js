jwt = require('jsonwebtoken')

module.exports = function(req, res, next) {
    const token = req.header('Authorization')

    if (!token) {
        return res.status(401).json({msg: "No token, authorization denied"})
    }

    try {
        const decoded = jwt.verify(token.split(' ')[1], process.env.SECRET)
        req.user = decoded
        next()
    } catch {
        return res.status(401).json({msg: "Token is not valid"})
    }
}