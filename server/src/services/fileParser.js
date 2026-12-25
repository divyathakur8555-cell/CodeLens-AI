import path from "path";

const languageMap = {
  ".js": "javascript",
  ".jsx": "javascript",
  ".ts": "typescript",
  ".tsx": "typescript",
  ".py": "python",
  ".java": "java",
  ".cpp": "cpp",
  ".c": "c",
  ".cs": "csharp",
  ".go": "go",
  ".php": "php",
  ".rb": "ruby",
  ".html": "html",
  ".css": "css",
  ".json": "json",
};

export function getLanguage(filename) {
  const extension = path.extname(filename).toLowerCase();
  return languageMap[extension] || "unknown";
}

export function parseUploadedFile(file) {
  if (!file || !file.buffer) {
    throw new Error("No uploaded file was provided.");
  }

  const source = file.buffer.toString("utf8");

  if (!source.trim()) {
    throw new Error("The uploaded file is empty.");
  }

  if (source.includes("\u0000")) {
    throw new Error("Binary files are not supported.");
  }

  return {
    filename: path.basename(file.originalname),
    language: getLanguage(file.originalname),
    source,
  };
}
