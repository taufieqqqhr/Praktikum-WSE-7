require("dotenv").config();

const express = require("express");
const helmet = require("helmet");
const cors = require("cors");
const rateLimit = require("express-rate-limit");
const morgan = require("morgan");

const employeesRoutes = require("./routes/employeesRoutes");
const infoRoutes = require("./routes/infoRoutes");
const errorHandler = require("./middlewares/errorHandler");

const app = express();

app.use(express.json());
app.use(morgan("dev"));
app.use(helmet());
app.use(cors({ origin: "http://localhost:3000" }));

const limiter = rateLimit({
  windowMs: process.env.RATE_LIMIT_WINDOW * 60 * 1000,
  max: process.env.RATE_LIMIT_MAX,
  message: {
    message: "Too many requests, please try again later."
  }
});

app.use("/api", limiter);

// ROUTES
app.use("/api/employees", employeesRoutes);
app.use("/api", infoRoutes);

// ⬇️ ERROR HANDLER HARUS PALING BAWAH
app.use(errorHandler);

app.listen(process.env.PORT, () => {
  console.log(`Server running on http://localhost:${process.env.PORT}`);
});
