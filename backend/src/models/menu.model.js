import mongoose from "mongoose";

const menuSchema = new mongoose.Schema(
  {
    restaurant: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Restaurant",
      required: true
    },
    name: {
      type: String,
      required: true,
      trim: true
    },
    discription:{
      type: String,
      required: true,
      trim: true
    },
    price: {
      type: Number,
      required: true,
      min: 0
    },
    category: {
      type: String,
      required:true
    },
    available: {
      type: Boolean,
      default: true
    },
    image:{
        type: String, //cloudinary url
        required: true,
    }
  },
  { timestamps: true }
);


export const Menu = mongoose.model("Menu", menuSchema);
