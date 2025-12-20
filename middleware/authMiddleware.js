import jwt from "jsonwebtoken";

export const protect = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "not authorized, no token" });
  }

  const token = authHeader.split(" ")[1];

  // if (!token) {
  //   return res.status(401).json({ message: "token missing" });
  // }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded.userId;
    next();
  } catch (error) {
    return res.status(401).json({ message: "not authorized, token failed" });
  }
};
