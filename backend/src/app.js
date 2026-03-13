const express = require("express");
const cors = require("cors");

const journalRoutes = require("./routes/journalRoutes");

const app = express();

// middleware
app.use(cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST"],
    allowedHeaders: ["Content-Type"]
}));
app.use(express.json());

// routes
app.use("/api/journal", journalRoutes);

module.exports = app;