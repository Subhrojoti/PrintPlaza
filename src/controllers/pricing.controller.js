import Pricing from "../models/Pricing.js";

/**
 * Get pricing
 */
export const getPricing = async (req, res) => {
  try {
    let pricing = await Pricing.findOne();

    // create default pricing if not exists
    if (!pricing) {
      pricing = await Pricing.create({});
    }

    res.json(pricing);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * Update pricing (partial updates allowed)
 */
export const updatePricing = async (req, res) => {
  try {
    let pricing = await Pricing.findOne();

    if (!pricing) {
      pricing = await Pricing.create(req.body);
    } else {
      mergeDeep(pricing, req.body);
      await pricing.save();
    }

    res.json(pricing);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * Reset pricing (optional admin utility)
 */
export const resetPricing = async (req, res) => {
  try {
    await Pricing.deleteMany();
    const pricing = await Pricing.create({});

    res.json({
      message: "Pricing reset successfully",
      pricing,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * Deep merge helper for nested updates
 */
function mergeDeep(target, source) {
  for (const key in source) {
    if (
      source[key] instanceof Object &&
      key in target &&
      target[key] instanceof Object
    ) {
      mergeDeep(target[key], source[key]);
    } else {
      target[key] = source[key];
    }
  }
}
