import express from "express";
import multer from "multer";

import { pool } from "../db.js";
import { requireAuth } from "../middleware/auth.js";
import { prepareReview } from "../services/reviewService.js";
import { getAiReview } from "../services/aiReview.js";
import { parseUploadedFile } from "../services/fileParser.js";

const router = express.Router();

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 500 * 1024,
  },
  fileFilter: (req, file, callback) => {
    const allowedExtensions = [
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
    ];

    const extension = file.originalname
      .slice(file.originalname.lastIndexOf("."))
      .toLowerCase();

    if (!allowedExtensions.includes(extension)) {
      return callback(new Error("Unsupported file type."));
    }

    callback(null, true);
  },
});

// CREATE REVIEW
router.post("/", requireAuth, upload.single("file"), async (req, res, next) => {
  try {
    let sourceCode = req.body.code || "";
    let language = req.body.language || "javascript";

    // Read uploaded file if provided
    if (req.file) {
      const parsedFile = await parseUploadedFile(req.file);

      sourceCode = parsedFile.code;
      language = parsedFile.language || language;
    }

    if (!sourceCode || !sourceCode.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please provide source code or upload a file.",
      });
    }

    // Prepare static analysis and code metrics
    const preparedReview = await prepareReview(sourceCode, language);

    // Generate AI review
    const aiReview = await getAiReview(sourceCode, language);

    const overallScore =
      preparedReview.overallScore ?? preparedReview.score ?? 0;

    const summary =
      aiReview.summary || preparedReview.summary || "Code review completed.";

    const staticFindings = preparedReview.staticFindings || [];

    const aiFindings = aiReview.findings || [];

    const metrics = preparedReview.metrics || {};

    // Save review in PostgreSQL
    const result = await pool.query(
      `INSERT INTO reviews
        (
          user_id,
          source_code,
          overall_score,
          summary,
          static_findings,
          ai_findings,
          metrics
        )
        VALUES ($1, $2, $3, $4, $5, $6, $7)
        RETURNING *`,
      [
        req.user.id,
        sourceCode,
        overallScore,
        summary,
        JSON.stringify(staticFindings),
        JSON.stringify(aiFindings),
        JSON.stringify(metrics),
      ],
    );

    return res.status(201).json({
      success: true,
      message: "Code review completed successfully.",
      review: result.rows[0],
    });
  } catch (error) {
    next(error);
  }
});

// GET ALL REVIEWS FOR LOGGED-IN USER
router.get("/", requireAuth, async (req, res, next) => {
  try {
    const search = req.query.search || req.query.q || "";

    const result = await pool.query(
      `SELECT *
       FROM reviews
       WHERE user_id = $1
       AND (
         summary ILIKE $2
         OR source_code ILIKE $2
       )
       ORDER BY created_at DESC`,
      [req.user.id, `%${search}%`],
    );

    return res.json({
      success: true,
      reviews: result.rows,
    });
  } catch (error) {
    next(error);
  }
});

// GET SINGLE REVIEW
router.get("/:id", requireAuth, async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!/^\d+$/.test(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid review ID.",
      });
    }

    const result = await pool.query(
      `SELECT *
       FROM reviews
       WHERE id = $1 AND user_id = $2`,
      [id, req.user.id],
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Review not found.",
      });
    }

    return res.json({
      success: true,
      review: result.rows[0],
    });
  } catch (error) {
    next(error);
  }
});

// DELETE REVIEW
router.delete("/:id", requireAuth, async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!/^\d+$/.test(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid review ID.",
      });
    }

    const result = await pool.query(
      `DELETE FROM reviews
       WHERE id = $1 AND user_id = $2
       RETURNING id`,
      [id, req.user.id],
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Review not found.",
      });
    }

    return res.json({
      success: true,
      message: "Review deleted successfully.",
    });
  } catch (error) {
    next(error);
  }
});

export default router;
