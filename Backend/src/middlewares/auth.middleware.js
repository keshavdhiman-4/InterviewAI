const jwt = require("jsonwebtoken")
const tokenBlacklistModel = require("../models/blacklist.model")

function extractToken(req) {
    if (req.cookies?.token) {
        return req.cookies.token
    }
    const authHeader = req.headers.authorization
    if (authHeader && authHeader.startsWith("Bearer ")) {
        return authHeader.slice(7).trim()
    }
    return null
}

async function authUser(req, res, next) {

    const token = extractToken(req)

    if (!token) {
        return res.status(401).json({
            message: "Token not provided."
        })
    }

    const isTokenBlacklisted = await tokenBlacklistModel.findOne({
        token
    })

    if (isTokenBlacklisted) {
        return res.status(401).json({
            message: "token is invalid"
        })
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET)

        req.user = decoded
        req.token = token

        next()

    } catch (err) {

        return res.status(401).json({
            message: "Invalid token."
        })
    }

}


module.exports = { authUser, extractToken }