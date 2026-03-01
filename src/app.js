import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth.routes.js";
import cookieParser from "cookie-parser";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Print Backend Running 🚀");
});

app.use(cookieParser());

app.use("/api/auth", authRoutes);
export default app;
