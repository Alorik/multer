import multer from "multer";
import path from "path";

// Storage configuration (diskStorage or memoryStorage)
const storage = multer.diskStorage({
  destination: "./uploads/", // local folder
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname)); // unique filename
  },
});

export const upload = multer({ storage });