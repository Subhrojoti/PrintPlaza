export const uploadFile = async (req, res) => {
  try {
    const file = req.file;

    res.json({
      message: "File uploaded successfully",
      fileUrl: file.path,
      publicId: file.filename,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
