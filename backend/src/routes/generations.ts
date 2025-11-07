import { Router } from "express";
import multer from "multer";
import { createGeneration, getGenerations } from "../controllers/generationsController";
import { protect } from "../middleware/authMiddleware";

// Multer for image upload
const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => {
    const uniqueName = Date.now() + "-" + file.originalname;
    cb(null, uniqueName);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
});

const router = Router();

router.post("/", protect, upload.single("image"), createGeneration);
router.get("/", protect, getGenerations);


export default router;
