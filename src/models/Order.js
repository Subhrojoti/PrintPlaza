import mongoose from "mongoose";

const orderItemSchema = new mongoose.Schema({
  serviceType: {
    type: String,
    enum: [
      "print",
      "xerox",
      "lamination",
      "spiral_binding",
      "photo_print",
      "photo_edit",
      "project_creation",
    ],
    required: true,
  },

  fileUrl: String,
  fileName: String,

  pages: Number,
  copies: Number,

  printType: {
    type: String,
    enum: ["bw", "color"],
  },

  description: String,

  price: {
    type: Number,
    default: 0,
  },
});

const orderSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    items: [orderItemSchema],

    subtotal: {
      type: Number,
      default: 0,
    },

    deliveryCharge: {
      type: Number,
      default: 0,
    },

    nightCharge: {
      type: Number,
      default: 0,
    },

    totalPrice: {
      type: Number,
      default: 0,
    },

    deliveryType: {
      type: String,
      enum: ["instant", "scheduled", "same_day"],
      default: "instant",
    },

    scheduledFor: Date,

    deliveryAddress: {
      type: String,
      required: true,
    },

    deliveryLocation: {
      type: {
        type: String,
        enum: ["Point"],
        default: "Point",
      },
      coordinates: {
        type: [Number],
        required: true,
      },
    },

    status: {
      type: String,
      enum: [
        "pending",
        "accepted",
        "printing",
        "ready",
        "out_for_delivery",
        "delivered",
        "cancelled",
      ],
      default: "pending",
    },

    paymentStatus: {
      type: String,
      enum: ["pending", "paid"],
      default: "pending",
    },
  },
  { timestamps: true },
);

orderSchema.index({ deliveryLocation: "2dsphere" });

export default mongoose.model("Order", orderSchema);
