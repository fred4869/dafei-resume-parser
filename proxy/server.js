import "dotenv/config";
import cors from "cors";
import express from "express";
import multer from "multer";

const app = express();
const upload = multer({ storage: multer.memoryStorage() });

const port = Number(process.env.PORT || 3001);
const apiKey = process.env.LANGCORE_API_KEY;
const uploadBaseUrl = trimTrailingSlash(process.env.LANGCORE_UPLOAD_BASE_URL || "");
const parseBaseUrl = trimTrailingSlash(process.env.LANGCORE_PARSE_BASE_URL || "");

app.use(
  cors({
    origin: true,
    credentials: true,
  }),
);
app.use(express.json({ limit: "2mb" }));

app.get("/api/health", (_req, res) => {
  res.json({
    ok: true,
    hasApiKey: Boolean(apiKey),
    uploadBaseUrlConfigured: Boolean(uploadBaseUrl),
    parseBaseUrlConfigured: Boolean(parseBaseUrl),
  });
});

app.post("/api/langcore/upload", upload.single("file"), async (req, res) => {
  try {
    ensureConfigured(apiKey, "LANGCORE_API_KEY");
    ensureConfigured(uploadBaseUrl, "LANGCORE_UPLOAD_BASE_URL");
    ensureFile(req.file);

    const upstream = await postMultipart(`${uploadBaseUrl}/api/file`, req.file, {});
    res.status(upstream.status).json(await asJson(upstream));
  } catch (error) {
    handleError(res, error);
  }
});

app.post("/api/langcore/parse", upload.single("file"), async (req, res) => {
  try {
    ensureConfigured(apiKey, "LANGCORE_API_KEY");
    ensureConfigured(parseBaseUrl, "LANGCORE_PARSE_BASE_URL");
    ensureFile(req.file);

    const fields = {
      doc_id: req.body.doc_id || `doc_${Date.now()}`,
      processing_params: normalizeProcessingParams(req.body.processing_params),
    };

    const upstream = await postMultipart(`${parseBaseUrl}/process_pdf`, req.file, fields);
    res.status(upstream.status).json(await asJson(upstream));
  } catch (error) {
    handleError(res, error);
  }
});

app.get("/api/langcore/parse-status/:taskId", async (req, res) => {
  try {
    ensureConfigured(apiKey, "LANGCORE_API_KEY");
    ensureConfigured(parseBaseUrl, "LANGCORE_PARSE_BASE_URL");

    const upstream = await fetch(`${parseBaseUrl}/task_status/${encodeURIComponent(req.params.taskId)}`, {
      headers: authHeaders(),
    });

    res.status(upstream.status).json(await asJson(upstream));
  } catch (error) {
    handleError(res, error);
  }
});

app.listen(port, () => {
  console.log(`LangCore proxy listening on http://localhost:${port}`);
});

function trimTrailingSlash(value) {
  return value.replace(/\/+$/, "");
}

function authHeaders() {
  return {
    Authorization: `Bearer ${apiKey}`,
  };
}

async function postMultipart(url, file, fields) {
  const formData = new FormData();
  const blob = new Blob([file.buffer], { type: file.mimetype || "application/octet-stream" });
  formData.append("file", blob, file.originalname);

  Object.entries(fields).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      formData.append(key, value);
    }
  });

  return fetch(url, {
    method: "POST",
    headers: authHeaders(),
    body: formData,
  });
}

async function asJson(response) {
  const text = await response.text();

  try {
    return JSON.parse(text);
  } catch {
    return {
      status: response.ok ? "success" : "error",
      message: text || response.statusText,
    };
  }
}

function normalizeProcessingParams(value) {
  if (!value) {
    return JSON.stringify({
      process_mode: "engineering",
      if_ocr: true,
      ocr_type: "paddle_ocr",
      layout_type: "paddle_layout",
      order_type: "None",
    });
  }

  if (typeof value === "string") {
    return value;
  }

  return JSON.stringify(value);
}

function ensureConfigured(value, envName) {
  if (!value) {
    const error = new Error(`Missing required environment variable: ${envName}`);
    error.statusCode = 500;
    throw error;
  }
}

function ensureFile(file) {
  if (!file) {
    const error = new Error("Missing file field in multipart/form-data");
    error.statusCode = 400;
    throw error;
  }
}

function handleError(res, error) {
  const statusCode = error.statusCode || 500;
  res.status(statusCode).json({
    status: "error",
    message: error.message || "Unexpected proxy error",
  });
}
