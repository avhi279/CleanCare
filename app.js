import dotenv from "dotenv";
dotenv.config();
import express from "express";
import userRoutes from "./routes/user.routes.js"
import ShopRouter from "./routes/Shop.route.js";
import ServiceRouter from "./routes/Service.route.js";
import Orderrouter from "./routes/Order.route.js";
import customerRoutes from "./routes/customer.routes.js";
import reviewRoutes from "./routes/review.routes.js";
import adminRoutes from "./routes/admin.routes.js";
import paymentRoutes from "./routes/payment.routes.js";
import subscriberRoutes from "./routes/subscriber.routes.js";
import cookieParser from "cookie-parser";
import cors from "cors";
dotenv.config();



import { generalLimiter } from "./middlewares/rateLimiter.middleware.js";

const app = express();

// Trust the first proxy (required for rate limiting on platforms like Render/Heroku)
// app.set("trust proxy", 1);

// Apply the general rate limiting middleware to all requests
app.use(generalLimiter);

console.log("Frontend_URL:", process.env.Frontend_URL);
app.use(cors({
    origin:process.env.Frontend_URL,
    credentials: true
}))


app.use(express.json({limit: "16kb"}))
app.use(express.urlencoded({ extended: true }))
app.use(express.static("public"))
app.use(cookieParser())



app.use("/api/v1/users",userRoutes)
app.use("/api/v1/shop",ShopRouter);
app.use("/api/v1/Service",ServiceRouter);
app.use("/api/v1/Order",Orderrouter);
app.use("/api/v1/customer", customerRoutes);
app.use("/api/v1/reviews", reviewRoutes);
app.use("/api/v1/admin", adminRoutes);
app.use("/api/v1/payments", paymentRoutes);
app.use("/api/v1/subscribers", subscriberRoutes);


export default app;