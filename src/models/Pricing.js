import mongoose from "mongoose";

const paperPrice = {
  singleSide: { type: Number, default: 1 },
  doubleSide: { type: Number, default: 2 },
};

const printPrice = {
  bwSingleSide: { type: Number, default: 2 },
  bwDoubleSide: { type: Number, default: 4 },
  colorSingleSide: { type: Number, default: 10 },
};

const pricingSchema = new mongoose.Schema(
  {
    xerox: {
      A6: paperPrice,
      A5: paperPrice,
      A4: paperPrice,
      B5: paperPrice,
      EXECUTIVE: paperPrice,
      LETTER: paperPrice,
    },

    print: {
      A6: printPrice,
      A5: printPrice,
      A4: printPrice,
      B5: printPrice,
      EXECUTIVE: printPrice,
      LETTER: printPrice,
    },

    lamination: {
      price: { type: Number, default: 15 },
    },

    spiralBinding: {
      price: { type: Number, default: 30 },
    },

    photoPrint: {
      passportSize: { type: Number, default: 20 },
    },

    projectCreation: {
      basePrice: { type: Number, default: 100 },
    },

    delivery: {
      baseCharge: { type: Number, default: 20 },
      freeAbove: { type: Number, default: 50 },
      nightCharge: { type: Number, default: 30 },
    },
  },
  { timestamps: true },
);

export default mongoose.model("Pricing", pricingSchema);
