import jwt from "jsonwebtoken";

const generateAccessToken = (user) => {
  const expiresIn = process.env.ACCESS_TOKEN_EXPIRES || "15m";
  return jwt.sign(
    {
      id: user._id,
      email: user.email,
      role: user.role,
    },
    process.env.ACCESS_TOKEN_SECRET,
    { expiresIn: isNaN(expiresIn) ? expiresIn : parseInt(expiresIn) },
  );
};

const generateRefreshToken = (user) => {
  const expiresIn = process.env.REFRESH_TOKEN_EXPIRES || "7d";
  return jwt.sign({ id: user._id }, process.env.REFRESH_TOKEN_SECRET, {
    expiresIn: isNaN(expiresIn) ? expiresIn : parseInt(expiresIn),
  });
};

export { generateAccessToken, generateRefreshToken };
