import mongoose, { Schema } from "mongoose";

const orderSchema = new mongoose.Schema(
  {
    restaurant: {
      type: Schema.Types.ObjectId,
      ref: "Restaurant",
      required: true,
    },
    customerName:{
      type: String,
      required: true,
    },
    customerContact:{
      type:Number,
      required:true,
    },
    table: {
      type: Number,
      required: true,
    },
    items: [
      {
        menuItem: {
          type: String,
          required: true,
        },
        quantity: {
          type: Number,
          min: 1,
          required: true,
        },
        price: {
          type: Number,
          required: true,
        },
      },
    ],
    specialRequest:{
      type:String,
    },
    status: {
      type: String,
      enum: ["pending", "preparing", "served", "completed", "cancelled"],
      default: "pending",
    },
    paymentId:{
      type: String,
      required:true,
    },
    totalAmount: {
      type: Number,
      required: true,
    },

  },{ timestamps: true }
);

export const Order = mongoose.model("Order", orderSchema);
