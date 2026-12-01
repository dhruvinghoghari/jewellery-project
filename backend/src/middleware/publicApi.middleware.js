const verifyApiKey = (req, res, next) => {
    const apiKey = req.headers["x-api-key"];

    if (!apiKey || apiKey !== process.env.API_KEY) {
        return res.status(403).json({
            success: false,
            message: "Access denied."
        });
    }

    next();
};

module.exports = verifyApiKey;