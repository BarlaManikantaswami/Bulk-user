const mongoose = require("mongoose");

const deviceSchema = new mongoose.Schema({
  ipAddress: {
    type: String
  },

  deviceType: {
    type: String,
    enum: ["Mobile", "Desktop"]
  },

  os: {
    type: String,
    enum: ["Android", "iOS", "Windows", "macOS"]
  }
});

const userSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
      trim: true,
      minlength: 3
    },

    email: {
      type: String,
      required: true,
      lowercase: true,
      unique: true,
      match: [/^\S+@\S+\.\S+$/, "Invalid email"]
    },

    phone: {
      type: String,
      required: true,
      unique: true,
      match: [/^[0-9]+$/, "Phone must be numeric"]
    },

    walletBalance: {
      type: Number,
      default: 0,
      min: 0
    },

    isBlocked: {
      type: Boolean,
      default: false
    },

    kycStatus: {
      type: String,
      enum: ["Pending", "Approved", "Rejected"],
      default: "Pending"
    },

    deviceInfo: deviceSchema
  },
  {
    timestamps: true
  }
);

/* Mandatory Unique Indexes */

userSchema.index({ email: 1 }, { unique: true });

userSchema.index({ phone: 1 }, { unique: true });

/* Optimized Compound Index */

userSchema.index({ isBlocked: 1, createdAt: -1 });

module.exports = mongoose.model("User", userSchema);