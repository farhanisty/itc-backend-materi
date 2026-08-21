import express from "express"
import taskRoutes from "./src/routes/task.route.js"
import { errorHandler } from "./src/middlewares/error.middleware.js"

const app = express();

app.use(express.json())

app.use("/api/tasks", taskRoutes)

app.use(errorHandler)

app.listen(3000, () => {
  console.log("Servernya sudah berjalan di port 3000")
})
