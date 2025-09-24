const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const logger = require("./utils/logger");
const searchRoutes = require("./routes/searchRoutes");

dotenv.config();

const app = express();

// middleware
app.use(cors());
app.use(express.json());
app.use(logger);

// routes
app.use("/api", searchRoutes);

module.exports = app;
