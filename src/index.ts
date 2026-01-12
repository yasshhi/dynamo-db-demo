import express from "express";
import todoRoutes from "./routes/todoRoutes";

const app = express();
const PORT = 3000;

// Middleware to parse JSON bodies
app.use(express.json());

app.use("/todos", todoRoutes);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
