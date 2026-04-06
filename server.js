const path = require("path");
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");

const Registration = require("./models/Registration");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;
const HOST = process.env.HOST || "0.0.0.0";
const NODE_ENV = process.env.NODE_ENV || "development";
const MONGODB_URI =
  process.env.MONGODB_URI ||
  "mongodb://127.0.0.1:27017/college_event_registration";
const allowedEvents = ["Tech Fest", "Cultural Event", "Workshop"];
const allowedDepartments = [
  "Computer Science",
  "Information Technology",
  "Electronics",
  "Business Administration"
];
const allowedYears = ["1st Year", "2nd Year", "3rd Year", "4th Year"];
const STORAGE_PROVIDER = process.env.STORAGE_PROVIDER || "mongodb";
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

let connectionPromise;

async function connectToDatabase() {
  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  if (!connectionPromise) {
    connectionPromise = mongoose
      .connect(MONGODB_URI, {
        serverSelectionTimeoutMS: 5000
      })
      .catch((error) => {
        connectionPromise = null;
        throw error;
      });
  }

  return connectionPromise;
}

app.use(
  cors({
    origin: process.env.CORS_ORIGIN
      ? process.env.CORS_ORIGIN.split(",").map((origin) => origin.trim())
      : true
  })
);
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.get("/api/health", (req, res) => {
  const databaseConnected = mongoose.connection.readyState === 1;

  res.json({
    success: true,
    message: "Service is running.",
    environment: NODE_ENV,
    storageProvider: STORAGE_PROVIDER,
    databaseConnected
  });
});

app.post("/register", async (req, res, next) => {
  try {
    const name = req.body.name ? req.body.name.trim() : "";
    const email = req.body.email ? req.body.email.trim().toLowerCase() : "";
    const studentId = req.body.studentId ? req.body.studentId.trim() : "";
    const phone = req.body.phone ? req.body.phone.trim() : "";
    const department = req.body.department ? req.body.department.trim() : "";
    const year = req.body.year ? req.body.year.trim() : "";
    const event = req.body.event ? req.body.event.trim() : "";

    if (!name || !email || !studentId || !department || !year || !event) {
      return res.status(400).json({
        success: false,
        message: "Please complete all required student information fields."
      });
    }

    if (!emailPattern.test(email)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email address."
      });
    }

    if (!allowedDepartments.includes(department)) {
      return res.status(400).json({
        success: false,
        message: "Please select a valid department."
      });
    }

    if (!allowedYears.includes(year)) {
      return res.status(400).json({
        success: false,
        message: "Please select a valid year of study."
      });
    }

    if (!allowedEvents.includes(event)) {
      return res.status(400).json({
        success: false,
        message: "Please select a valid event."
      });
    }

    await connectToDatabase();

    const registration = await Registration.create({
      name,
      email,
      studentId,
      phone,
      department,
      year,
      event
    });

    return res.status(201).json({
      success: true,
      message: "Registration submitted successfully.",
      registration: {
        id: registration._id,
        name: registration.name,
        email: registration.email,
        studentId: registration.studentId,
        phone: registration.phone,
        department: registration.department,
        year: registration.year,
        event: registration.event
      }
    });
  } catch (error) {
    return next(error);
  }
});

app.use((err, req, res, next) => {
  if (res.headersSent) {
    return next(err);
  }

  const isDatabaseError =
    err instanceof mongoose.Error || err.name === "MongoServerError";

  console.error(err);

  return res.status(isDatabaseError ? 503 : 500).json({
    success: false,
    message: isDatabaseError
      ? "The database is currently unavailable. Please try again shortly."
      : "Something went wrong while processing your request."
  });
});

app.listen(PORT, HOST, async () => {
  console.log(`Server running at http://localhost:${PORT}`);
  console.log(`Environment: ${NODE_ENV}`);
  console.log(`Storage provider: ${STORAGE_PROVIDER}`);

  try {
    await connectToDatabase();
    console.log("MongoDB connected successfully.");
  } catch (error) {
    console.warn("MongoDB connection could not be established at startup.");
    console.warn(error.message);
  }
});
