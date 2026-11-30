const publicApiMiddleware = (req, res, next) => {
  if (req.headers.accept?.includes("text/html")) {
    return res.redirect(`${process.env.CLIENT_URL}/product`);
  }

  next();
};

module.exports = publicApiMiddleware;