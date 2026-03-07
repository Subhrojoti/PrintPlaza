import Service from "../models/Service.js";

/**
 * Get all active services (mobile app will use this)
 */
export const getActiveServices = async (req, res) => {
  try {
    const services = await Service.find({ isActive: true }).sort({
      createdAt: 1,
    });

    res.json(services);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * Get all services (admin)
 */
export const getAllServices = async (req, res) => {
  try {
    const services = await Service.find().sort({ createdAt: 1 });

    res.json(services);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * Create new service
 */
export const createService = async (req, res) => {
  try {
    const service = await Service.create(req.body);

    res.status(201).json(service);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * Update service
 */
export const updateService = async (req, res) => {
  try {
    const service = await Service.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });

    res.json(service);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * Delete service
 */
export const deleteService = async (req, res) => {
  try {
    await Service.findByIdAndDelete(req.params.id);

    res.json({ message: "Service deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
