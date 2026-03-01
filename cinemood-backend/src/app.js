const express = require("express");
const cors = require("cors");
const morgan = require("morgan");

const recommendationRoutes = require("./routes/recommendationRoutes");
const errorHandler = require("./middlewares/errorHandler");

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

app.get("/", (req, res) => {
  res.json({ status: "CineMood Backend Active" });
});

app.use("/api/recommend", recommendationRoutes);

// Global error handler
app.use(errorHandler);

module.exports = app;