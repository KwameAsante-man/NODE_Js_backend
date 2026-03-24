const jwt = require('jsonwebtoken')

async function auth(req, res, next) {
    try {
        // const authHeaders = req.headers["authorization"];
        const token =
            req.cookies.accessToken || req?.headers?.authorization.split(" ")[1];

        if (!token) {
            return res.status(401).json({
                message: "Provide token",
            });
        }

        const decode = await jwt.verify(token, process.env.ACCESS_TOKEN_SECRET_KEY);
        if (!decode) {
            return res.status(401).json({
                message: "Unauthorized Access",
                success: "false",
                error: "true",
            });
        }
        req.userInfo = decode.id;

        next();
    } catch (error) {
        return res.status(500).json({
            message: error.message || error,
            success: "false",
            error: "true",
        });
    }
}

module.exports = auth;