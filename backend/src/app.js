import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import ApiError from "./utills/ApiError.js";
import errorHandler from "./middleware/errorHandler.js";

const app = express();

app.use(express.json({ limit: "16kb" }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(
    cors({
        origin: process.env.CLIENT_URL?.split(",") || "http://localhost:3000",
        credentials: true,
        methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
        allowedHeaders: ["Content-Type", "Authorization"],
    })
);

app.get("/", (req, res) => {
    res.send("this is home page");
});

import authRouter from "./routes/auth.routes.js";
app.use("/api/v1/auth", authRouter);

app.use(errorHandler);

export default app;
