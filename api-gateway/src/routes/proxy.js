import { createProxyMiddleware } from "http-proxy-middleware";
import { verifyToken } from "../middleware/auth.js";

// Build proxy options — pathFilter lets the proxy match the full path
// so Express does NOT strip the prefix before forwarding.
const makeProxy = (pathFilter, target, extraMiddleware = []) => ({
  pathFilter,
  target,
  changeOrigin: true,
  on: {
    error: (err, req, res) => {
      res
        .status(502)
        .json({ message: "Service unavailable", error: err.message });
    },
  },
});

export default function registerProxyRoutes(app) {
  // ✅ Public — no auth required
  // Using pathFilter inside the proxy so Express doesn't strip "/api/auth"
  // before forwarding → auth-service receives the full path correctly.
  app.use(
    createProxyMiddleware(makeProxy("/api/auth", process.env.AUTH_SERVICE_URL)),
  );

  // 🔒 Protected — JWT required
  app.use(
    "/api/users",
    verifyToken,
    createProxyMiddleware(
      makeProxy("/api/users", process.env.USER_SERVICE_URL),
    ),
  );
  app.use(
    "/api/listings",
    verifyToken,
    createProxyMiddleware(
      makeProxy("/api/listings", process.env.LISTING_SERVICE_URL),
    ),
  );
  app.use(
    "/api/requests",
    verifyToken,
    createProxyMiddleware(
      makeProxy("/api/requests", process.env.REQUEST_SERVICE_URL),
    ),
  );
  app.use(
    "/api/orders",
    verifyToken,
    createProxyMiddleware(
      makeProxy("/api/orders", process.env.ORDER_SERVICE_URL),
    ),
  );
  app.use(
    "/api/payments",
    verifyToken,
    createProxyMiddleware(
      makeProxy("/api/payments", process.env.PAYMENT_SERVICE_URL),
    ),
  );
  app.use(
    "/api/reviews",
    verifyToken,
    createProxyMiddleware(
      makeProxy("/api/reviews", process.env.REVIEW_SERVICE_URL),
    ),
  );
  app.use(
    "/api/search",
    verifyToken,
    createProxyMiddleware(
      makeProxy("/api/search", process.env.SEARCH_SERVICE_URL),
    ),
  );
  app.use(
    "/api/notifications",
    verifyToken,
    createProxyMiddleware(
      makeProxy("/api/notifications", process.env.NOTIFICATION_SERVICE_URL),
    ),
  );
  app.use(
    "/api/admin",
    verifyToken,
    createProxyMiddleware(
      makeProxy("/api/admin", process.env.ADMIN_SERVICE_URL),
    ),
  );
}
