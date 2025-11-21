import mongoose, { Schema } from "mongoose";

const restaurantSchema = new mongoose.Schema(
  {
    owner: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 3,
      maxlength: 100,
    },
    address: {
      type: String,
      required: true,
      trim: true,
      minlength: 10,
      maxlength: 250,
    },
    tables: {
      type: Number,
      required: true,
      min: 1,
      max: 1000,
    },
    gstin: {
      type: String,
      required: true,
      match: /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/,
    },
    addhar: {
      type: String,
      required: true,
      match: /^[0-9]{12}$/,
    },
    pancard: {
      type: String,
      required: true,
      match: /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/, 
      uppercase: true,
    },
    phoneNumber: {
      type: String,
      required: true,
      match: /^[6-9][0-9]{9}$/, 
    },
    QrCodeUrl: { 
      type: String, 
      required: true
    },
    username: { 
      type: String, 
      required: true,
      unique: true,}
  },  { timestamps: true }
);

export const Restaurant = mongoose.model("Restaurant", restaurantSchema);
