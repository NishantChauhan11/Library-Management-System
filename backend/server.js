// import express from "express";
// import cors from "cors";
// import 'dotenv/config';

// import { connectDB } from "./config/db.js";

// import authRoutes from "./routes/authRoutes.js";
// import bookRoutes from "./routes/bookRoutes.js";
// import studentRoutes from "./routes/studentRoutes.js";

// const PORT = 5000;
// const app = express();

// app.use(cors());
// app.use(express.json());

// connectDB();

// app.use("/api/auth", authRoutes);
// app.use("/api/books", bookRoutes);
// app.use("/api/students", studentRoutes);

// app.get("/", (req, res) => {
//   res.send("API WORKING");
// });

// app.listen(PORT, () => {
//   console.log(`Server Started on http://localhost:${PORT}`);
// });




import express from "express";
import cors from "cors";
import "dotenv/config";

import { connectDB } from "./config/db.js";

import authRoutes from "./routes/authRoutes.js";
import bookRoutes from "./routes/bookRoutes.js";
import studentRoutes from "./routes/studentRoutes.js";

const app = express();

const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/books", bookRoutes);
app.use("/api/students", studentRoutes);

// Health Check
app.get("/", (req, res) => {
  res.send("Library Management System API Working");
});

// Start Server
const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();
