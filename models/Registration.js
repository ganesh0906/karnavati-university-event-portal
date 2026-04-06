const mongoose = require("mongoose");

const registrationSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true
    },
    studentId: {
      type: String,
      required: true,
      trim: true
    },
    phone: {
      type: String,
      trim: true,
      default: ""
    },
    department: {
      type: String,
      required: true,
      enum: ["Computer Science", "Information Technology", "Electronics", "Business Administration"]
    },
    year: {
      type: String,
      required: true,
      enum: ["1st Year", "2nd Year", "3rd Year", "4th Year"]
    },
    event: {
      type: String,
      required: true,
      enum: ["Tech Fest", "Cultural Event", "Workshop"]
    }
  },
  {
    timestamps: true,
    versionKey: false
  }
);

module.exports = mongoose.model("Registration", registrationSchema);
