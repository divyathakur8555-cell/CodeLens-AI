import multer from "multer";
import path from "path";

const allowedExtensions = new Set([
  ".js",
  ".jsx",
  ".ts",
  ".tsx",
  ".py",
  ".java",
  ".cpp",
  ".c",
  ".cs",
  ".go",
  ".php",
  ".rb",
  ".html",
  ".css",
  ".json",
]);

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 500 * 1024,
    files: 1,
  },
  fileFilter(req, file, callback) {
    const extension = path.extname(file.originalname).toLowerCase();

    if (!allowedExtensions.has(extension)) {
      const error = new Error("Unsupported source file type.");
      error.statusCode = 400;
      return callback(error);
    }

    callback(null, true);
  },
});

export default upload;
