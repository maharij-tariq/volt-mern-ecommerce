
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import connectionDB from "./config/db.js";
import router from './router/route.js';
import productRoute from './router/productRoute.js';
import cartRouter from './router/cartRouter.js';
import AddressRouter from './router/AddressRouter.js';
import adminRoutes from './router/adminRoute.js';
import OrderRoute from './router/orderRouter.js';
import cookieParser from 'cookie-parser';

dotenv.config();

const app = express();

const allowedOrigins = [
  "http://localhost:5173",
  "https://volt-mern-ecommerce.vercel.app",
  "https://volt-mern-ecommerce-4j400hjx6-maharij.vercel.app"
];

app.use(cors({
  origin: allowedOrigins,
  credentials: true,
}));

app.use(cookieParser());
app.use(express.json());
app.set("trust proxy", 1);

// MongoDB Connection
app.use(async (req, res, next) => {
  try {
    await connectionDB();
    next();
  } catch (error) {
    console.log("Database connection error:", error);
    res.status(500).json({
      message: "Database connection failed"
    });
  }
});

// Existing Routes
app.use('/', router);
app.use('/api/product', productRoute);
app.use('/cart', cartRouter);
app.use('/address', AddressRouter);
app.use('/admin', adminRoutes);
app.use('/order', OrderRoute);

// Local development
if (process.env.NODE_ENV !== 'production') {
  const PORT = process.env.PORT || 5005;

  app.listen(PORT, () => {
    console.log(`server is listening on ${PORT}`);
  });
}

export default app;

