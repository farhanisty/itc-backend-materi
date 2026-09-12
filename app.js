import express from "express"
import authRoutes from './src/routes/auth.route.js';
import taskRoutes from "./src/routes/task.route.js"
import { errorHandler } from "./src/middlewares/error.middleware.js"
import dotenv from "dotenv"
import prisma from "./src/config/prisma.js";

dotenv.config();

const app = express();

app.use(express.json())

app.use('/api/auth', authRoutes);
app.use("/api/tasks", taskRoutes)

app.use(errorHandler)

app.listen(3000, () => {
  console.log("Servernya sudah berjalan di port 3000")
  prisma.$connect().then(() => {
    console.log("Database connected")
  })
})
