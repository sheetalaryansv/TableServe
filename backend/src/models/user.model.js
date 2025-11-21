import mongoose from "mongoose";
import bcrypt from "bcrypt";
import jwt from 'jsonwebtoken';

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
      minlength: [2, "Name must be at least 2 characters"],
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      match: [
        /^\S+@\S+\.\S+$/,
        "Please provide a valid email address",
      ],
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: [6, "Password must be at least 6 characters"],
      select: false, // Don't return password by default
    },
    kycSubmitted:{
        type: Boolean,
        default: false,
    },
    verified:{
        type: Boolean,
        default: false,
    },
     refreshToken:{
        type: String,
    }
  },
  { timestamps: true }
);

// Pre-save hook to hash password before saving
userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

// Method to compare password
userSchema.methods.comparePassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

userSchema.methods.generateAccessToken =async function () {
    return jwt.sign({
        _id: this._id,
        email: this.email,
        name: this.name,
    },
        process.env.ACCESS_TOKEN_SCERET,
    {
        expiresIn: process.env.ACCESS_TOKEN_EXPIRY
    })
}
userSchema.methods.generateRefreshToken =async function () {
    return jwt.sign({
        _id: this._id,
        
    },
        process.env.REFRESH_TOKEN_SCERET,
    {
        expiresIn: process.env.REFRESH_TOKEN_EXPIRY
    })
}



export const User = mongoose.model("User", userSchema);
